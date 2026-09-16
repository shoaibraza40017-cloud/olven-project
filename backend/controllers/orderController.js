import mongoose from "mongoose";
import orderModel from "../models/orderModel.js";
import productModel from "../models/productModel.js";
import userModel from "../models/userModel.js";
import razorpay from 'razorpay'
import crypto from "crypto";
import { sendEmail } from "../utils/mailer.js";
import sendOrderEmails from "../services/emailService.js";
import redisClient from "../config/redis.js";
import sendCancelOrderEmails from "../services/sendCancelOrderEmails.js";
import {placeSingleOrder, getAwbFromJobId, generateLabel, generateInvoice as generateShipyaariInvoice, generateManifest, cancelShipment, placeDraftOrder} from "../services/shipyaariService.js";
import generateInvoice from "../utils/generateInvoice.js";

const currency ='inr'
const deliveryCharge=41

const razorpayInstance = new razorpay({
  key_id : process.env.RAZORPAY_KEY_ID,
  key_secret: process.env.RAZORPAY_KEY_SECRET
})

const generateOrderTable = (items) => {

  const rows = items.map(item => {

    const total = item.price * item.quantity;

    return `
      <tr style="border-bottom:1px solid #eee;">
        
        <td style="padding:10px;">
          <img src="${item.image}" width="60" style="border-radius:6px"/>
        </td>

        <td style="padding:10px;">
          <b>${item.name}</b>
          ${item.size ? `<br/><small>Size: ${item.size}</small>` : ""}
        </td>

        <td align="center" style="padding:10px;">
          ${item.quantity}
        </td>

        <td align="right" style="padding:10px;">
          ₹${item.price}
        </td>

        <td align="right" style="padding:10px;font-weight:600;">
          ₹${total}
        </td>

      </tr>
    `;

  }).join("");

  const grandTotal = items.reduce((acc, item) => {
    return acc + item.price * item.quantity;
  }, 0);

  return `
  <table width="100%" cellpadding="0" cellspacing="0" style="border-collapse:collapse;font-family:Arial">

    <thead style="background:#111;color:#fff">

      <tr>
        <th style="padding:12px">Image</th>
        <th align="left" style="padding:12px">Product</th>
        <th align="center" style="padding:12px">Qty</th>
        <th align="right" style="padding:12px">Price</th>
        <th align="right" style="padding:12px">Total</th>
      </tr>

    </thead>

    <tbody>

      ${rows}

      <tr>

        <td colspan="4" align="right" style="padding:14px;font-weight:bold">
          Grand Total
        </td>

        <td align="right" style="padding:14px;font-weight:bold;font-size:16px">
          ₹${grandTotal}
        </td>

      </tr>

    </tbody>

  </table>
  `;
};

export const placeOrder = async (req, res) => {
    try {
        const userId = req.user._id;
        const { items, amount, address, orderFrom } = req.body;

        if (!amount || Number(amount) < 1499) {
            return res.status(400).json({
                success: false,
                message: "Cash on Delivery is only available for orders of ₹1,499 and above. Please choose Online Payment."
            });
        }

        const fixedItems = [];
        let hasAccessoriesProduct = false;
        let totalWeight = 0;

        for (const item of items) {
            const product = await productModel.findById(item._id);
            if (!product) {
                return res.status(404).json({ success: false, message: "Product not found." });
            }
            if (product.availableQuantity < item.quantity) {
                return res.status(400).json({ success: false, message: `${product.name} is out of stock` });
            }
            await productModel.findByIdAndUpdate(product._id, { $inc: { availableQuantity: -item.quantity } });
            if (product.accessories === "Accessories") hasAccessoriesProduct = true;
            const productWeight = Number(product.weight || 0.5);
            totalWeight += productWeight * item.quantity;
            fixedItems.push({
                productId: product._id,
                name: product.name,
                price: product.price,
                quantity: item.quantity,
                size: item.size || "",
                image: product.image,
                category: product.category,
                subCategory: product.subCategory,
                accessories: product.accessories,
                status: "OrderPlaced",
                cancelledBy: null
            });
        }

        const orderAddress = {
            firstName: address.firstName || address.fullName?.split(" ")[0] || "",
            lastName: address.lastName || address.fullName?.split(" ").slice(1).join(" ") || "",
            email: address.email || "",
            street: address.street || [address.addressLine1, address.addressLine2, address.landmark].filter(Boolean).join(", "),
            city: address.city || "",
            state: address.state || "",
            zipcode: address.zipcode || address.pincode || "",
            country: address.country || "India",
            phone: address.phone || address.mobile || "",
            fullName: address.fullName || "",
            mobile: address.mobile || "",
            alternateMobile: address.alternateMobile || "",
            addressLine1: address.addressLine1 || "",
            addressLine2: address.addressLine2 || "",
            landmark: address.landmark || "",
            pincode: address.pincode || "",
            addressType: address.addressType || "Home",
            isDefault: address.isDefault || false
        };

        const newOrder = new orderModel({
            userId,
            items: fixedItems,
            amount,
            address: orderAddress,
            paymentMethod: "COD",
            payment: false,
            orderFrom,
            date: Date.now(),
            shipyaari: {
                orderId: "",
                shipmentId: "",
                awb: "",
                courierName: "",
                courierId: "",
                trackingStatus: "Pending",
                trackingRemark: "",
                trackingUrl: "",
                labelUrl: "",
                invoiceUrl: "",
                manifestUrl: "",
                pickupRequested: false,
                pickupStatus: "",
                isSynced: false
            }
        });

        await newOrder.save();

        res.status(200).json({
            success: true,
            message: "Order placed successfully",
            orderId: newOrder._id
        });

        setImmediate(async () => {
            let invoice = null;

            try {
                const subtotal = fixedItems.reduce((sum, item) => sum + (item.price * item.quantity), 0);
                const shippingCharge = Math.max(0, amount - subtotal);

                const shipyaariPayload = {
                    pickupDetails: {
                        addressType: "warehouse",
                        fullAddress: process.env.SHIPPER_ADDRESS,
                        pincode: Number(process.env.SHIPPER_PINCODE),
                        startTime: "09",
                        endTime: "18",
                        latitude: process.env.SHIPPER_LATITUDE,
                        longitude: process.env.SHIPPER_LONGITUDE,
                        contact: {
                            name: process.env.SHIPPER_NAME,
                            mobileNo: Number(process.env.SHIPPER_PHONE),
                            alternateMobileNo: Number(process.env.SHIPPER_ALT_PHONE || process.env.SHIPPER_PHONE)
                        }
                    },
                    deliveryDetails: {
                        addressType: "home",
                        fullAddress: orderAddress.street,
                        pincode: Number(orderAddress.zipcode),
                        startTime: "10",
                        endTime: "18",
                        latitude: "",
                        longitude: "",
                        contact: {
                            name: orderAddress.fullName,
                            mobileNo: Number(orderAddress.mobile),
                            alternateMobileNo: Number(orderAddress.alternateMobile || orderAddress.mobile),
                            email: orderAddress.email
                        },
                        gstNumber: ""
                    },
                    boxInfo: [{
                        name: "Box-1",
                        type: "parcel",
                        weightUnit: "Kg",
                        deadWeight: totalWeight,
                        length: 20,
                        breadth: 20,
                        height: 10,
                        qty: fixedItems.reduce((sum, item) => sum + item.quantity, 0),
                        discount: 0,
                        measureUnit: "cm",
                        products: fixedItems.map((item, index) => {
                            const itemSubtotal = item.price * item.quantity;
                            const itemShipping = index === fixedItems.length - 1
                                ? shippingCharge - fixedItems.slice(0, -1).reduce((sum, p) => sum + ((p.price * p.quantity) / subtotal) * shippingCharge, 0)
                                : ((itemSubtotal / subtotal) * shippingCharge);
                            const finalUnitPrice = (itemSubtotal + itemShipping) / item.quantity;
                            return {
                                name: item.name,
                                category: item.category || "Fashion",
                                sku: item.productId.toString(),
                                hsnCode: item.hsnCode || "6206",
                                qty: item.quantity,
                                unitPrice: Number(finalUnitPrice.toFixed(2)),
                                sellingPrice: Number(finalUnitPrice.toFixed(2)),
                                totalPrice: Number((itemSubtotal + itemShipping).toFixed(2)),
                                discount: 0,
                                unitTax: 0,
                                totalDiscount: 0,
                                weightUnit: "Kg",
                                deadWeight: totalWeight,
                                length: 20,
                                breadth: 20,
                                height: 10,
                                measureUnit: "cm",
                                images: item.image ? [item.image] : []
                            };
                        }),
                        codInfo: { isCod: true, collectableAmount: amount, invoiceValue: amount },
                        podInfo: { isPod: false },
                        insurance: false
                    }],
                    orderType: "B2C",
                    transit: "FORWARD",
                    courierPartner: "",
                    courierPartnerServices: "",
                    serviceMode: "AIR",
                    giftCharges: 0,
                    shippingCharges: 0,
                    transactionCharges: 0,
                    advanceAmountPaid: 0,
                    servicePriority: "cheapest",
                    source: "API",
                    qcType: "DoorStep",
                    returnReason: "",
                    orderFutureDate: "",
                    pickupDate: "",
                    gstNumber: "",
                    childGstNumber: "",
                    parentId: "",
                    childId: "",
                    orderId: newOrder._id.toString(),
                    eWayBillNo: "",
                    brandName: "DudeDice",
                    brandLogo: process.env.BRAND_LOGO || ""
                };

                let shipmentResponse = null;
                let isDraft = false;

                try {
                    shipmentResponse = await placeSingleOrder(shipyaariPayload);
                } catch (err) {
                    const message = JSON.stringify(err).toLowerCase();
                    if (message.includes("wallet")) {
                        try {
                            shipmentResponse = await placeDraftOrder(shipyaariPayload);
                            isDraft = true;
                        } catch (draftErr) {
                            console.error("Draft order failed:", draftErr);
                            newOrder.orderStatus = "PLACED";
                            newOrder.shipyaariStatus = "PENDING_BOOKING";
                            newOrder.shipyaariPayload = shipyaariPayload;
                            await newOrder.save();
                        }
                    } else {
                        console.error("Shipyaari order error:", err);
                    }
                }

                if (shipmentResponse) {
                    const shipment = shipmentResponse.data[0];
                    const orderId = shipment.orderId || "";
                    const shipyaariId = shipment.shipyaariId || "";
                    const awb = shipment.awbs?.[0]?.tracking?.awb || "";
                    const trackingStatus = shipment.awbs?.[0]?.tracking?.status?.[0]?.currentStatus || (isDraft ? "DRAFT" : "BOOKED");
                    const trackingRemark = shipment.awbs?.[0]?.tracking?.status?.[0]?.description || "";
                    const courierName = shipment.awbs?.[0]?.charges?.partnerName || "";
                    const courierService = shipment.awbs?.[0]?.charges?.partnerServiceName || "";

                    newOrder.shipyaari = {
                        orderId,
                        shipmentId: shipyaariId,
                        awb,
                        courierName,
                        courierId: courierService,
                        trackingStatus,
                        trackingRemark,
                        trackingUrl: "",
                        labelUrl: "",
                        invoiceUrl: "",
                        shipyaariInvoiceUrl: "",
                        manifestUrl: "",
                        pickupRequested: true,
                        pickupStatus: isDraft ? "Draft" : "Booked",
                        deliveredAt: null,
                        cancelledAt: null,
                        isSynced: true,
                        lastSyncedAt: new Date(),
                        response: shipment
                    };

                    let shipyaariInvoice = null;

                    if (!isDraft && awb) {
                        try {
                            await generateLabel([awb]);
                        } catch (err) {
                            console.error("Label generation error:", err.message);
                        }

                        try {
                            shipyaariInvoice = await generateShipyaariInvoice([awb]);
                        } catch (err) {
                            console.error("Shipyaari invoice error:", err.message);
                        }

                        try {
                            invoice = await generateInvoice({
                                order: newOrder,
                                invoiceNumber: `INV-${newOrder._id.toString().slice(-8).toUpperCase()}`,
                                invoiceDate: new Date().toLocaleDateString("en-IN")
                            });
                        } catch (err) {
                            console.error("Custom invoice error:", err.message);
                        }

                        try {
                            await generateManifest([awb]);
                        } catch (err) {
                            console.error("Manifest error:", err.message);
                        }
                    }

                    newOrder.shipyaari.invoiceUrl = invoice?.invoiceUrl || "";
                    newOrder.shipyaari.shipyaariInvoiceUrl = shipyaariInvoice?.invoiceUrl || "";
                    await newOrder.save();
                }
            } catch (err) {
                console.error("Shipyaari processing error:", err);
            }

            try {
                await redisClient.del("products:list");
                for (const item of fixedItems) {
                    await redisClient.del(`product:${item.productId}`);
                }
            } catch (err) {
                console.error("Redis error:", err.message);
            }

            try {
                await userModel.findByIdAndUpdate(userId, { cartData: {} });
            } catch (err) {
                console.error("Cart clear error:", err.message);
            }

            try {
                const user = await userModel.findById(userId);
                let internalEmails = [process.env.ADMIN_EMAIL];
                if (hasAccessoriesProduct && process.env.PARTNER_EMAIL) {
                    internalEmails.push(process.env.PARTNER_EMAIL);
                }
                await sendOrderEmails({
                    order: newOrder,
                    user,
                    adminEmails: internalEmails,
                    trackUrl: `${process.env.FRONTEND_URL}/orders`,
                    invoiceUrl: invoice?.invoiceUrl,
                    invoicePath: invoice?.filePath
                });
                console.log("Order emails sent to user and admin");
            } catch (err) {
                console.error("Email error:", err);
            }
        });

    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message || "Something went wrong while placing order."
        });
    }
};

export const placeOrderRazorpay = async (req, res) => {
    try {
        const { amount } = req.body;

        const options = {
            amount: amount * 100,
            currency: "INR",
            receipt: "receipt_" + Date.now()
        };

        const razorpayOrder = await razorpayInstance.orders.create(options);

        res.json({
            success: true,
            order: razorpayOrder
        });

    } catch (error) {
        console.error("Razorpay order create error:", error);
        res.json({
            success: false,
            message: error.message
        });
    }
};

export const verifyRazorpay = async (req, res) => {
    try {
        const userId = req.user._id;
        const {
            razorpay_order_id,
            razorpay_payment_id,
            razorpay_signature,
            items,
            amount,
            address,
            orderFrom
        } = req.body;

        const body = razorpay_order_id + "|" + razorpay_payment_id;

        const expectedSignature = crypto
            .createHmac("sha256", process.env.RAZORPAY_KEY_SECRET)
            .update(body)
            .digest("hex");

        if (expectedSignature !== razorpay_signature) {
            return res.status(400).json({
                success: false,
                message: "Payment verification failed"
            });
        }

        const fixedItems = [];
        let hasAccessoriesProduct = false;
        let totalWeight = 0;

        for (const item of items) {
            const product = await productModel.findById(item._id);
            if (!product) {
                return res.status(404).json({ success: false, message: "Product not found." });
            }
            if (product.availableQuantity < item.quantity) {
                return res.status(400).json({ success: false, message: `${product.name} is out of stock` });
            }
            await productModel.findByIdAndUpdate(product._id, { $inc: { availableQuantity: -item.quantity } });
            if (product.accessories === "Accessories") hasAccessoriesProduct = true;
            const productWeight = Number(product.weight || 0.5);
            totalWeight += productWeight * item.quantity;
            fixedItems.push({
                productId: product._id,
                name: product.name,
                price: product.price,
                quantity: item.quantity,
                size: item.size || "",
                image: product.image,
                category: product.category,
                subCategory: product.subCategory,
                accessories: product.accessories,
                status: "OrderPlaced",
                cancelledBy: null
            });
        }

        const orderAddress = {
            firstName: address.firstName || address.fullName?.split(" ")[0] || "",
            lastName: address.lastName || address.fullName?.split(" ").slice(1).join(" ") || "",
            email: address.email || "",
            street: address.street || [address.addressLine1, address.addressLine2, address.landmark].filter(Boolean).join(", "),
            city: address.city || "",
            state: address.state || "",
            zipcode: address.zipcode || address.pincode || "",
            country: address.country || "India",
            phone: address.phone || address.mobile || "",
            fullName: address.fullName || "",
            mobile: address.mobile || "",
            alternateMobile: address.alternateMobile || "",
            addressLine1: address.addressLine1 || "",
            addressLine2: address.addressLine2 || "",
            landmark: address.landmark || "",
            pincode: address.pincode || "",
            addressType: address.addressType || "Home",
            isDefault: address.isDefault || false
        };

        const newOrder = new orderModel({
            userId,
            items: fixedItems,
            amount,
            address: orderAddress,
            paymentMethod: "Razorpay",
            payment: true,
            orderFrom,
            date: Date.now(),
            shipyaari: {
                orderId: "",
                shipmentId: "",
                awb: "",
                courierName: "",
                courierId: "",
                trackingStatus: "Pending",
                trackingRemark: "",
                trackingUrl: "",
                labelUrl: "",
                invoiceUrl: "",
                manifestUrl: "",
                pickupRequested: false,
                pickupStatus: "",
                isSynced: false
            }
        });

        await newOrder.save();

        res.status(200).json({
            success: true,
            message: "Payment successful & order placed",
            orderId: newOrder._id
        });

        setImmediate(async () => {
            let invoice = null;

            try {
                const subtotal = fixedItems.reduce((sum, item) => sum + (item.price * item.quantity), 0);
                const shippingCharge = Math.max(0, amount - subtotal);

                const shipyaariPayload = {
                    pickupDetails: {
                        addressType: "warehouse",
                        fullAddress: process.env.SHIPPER_ADDRESS,
                        pincode: Number(process.env.SHIPPER_PINCODE),
                        startTime: "09",
                        endTime: "18",
                        latitude: process.env.SHIPPER_LATITUDE,
                        longitude: process.env.SHIPPER_LONGITUDE,
                        contact: {
                            name: process.env.SHIPPER_NAME,
                            mobileNo: Number(process.env.SHIPPER_PHONE),
                            alternateMobileNo: Number(process.env.SHIPPER_ALT_PHONE || process.env.SHIPPER_PHONE)
                        }
                    },
                    deliveryDetails: {
                        addressType: "home",
                        fullAddress: orderAddress.street,
                        pincode: Number(orderAddress.zipcode),
                        startTime: "10",
                        endTime: "18",
                        latitude: "",
                        longitude: "",
                        contact: {
                            name: orderAddress.fullName,
                            mobileNo: Number(orderAddress.mobile),
                            alternateMobileNo: Number(orderAddress.alternateMobile || orderAddress.mobile),
                            email: orderAddress.email
                        },
                        gstNumber: ""
                    },
                    boxInfo: [{
                        name: "Box-1",
                        type: "parcel",
                        weightUnit: "Kg",
                        deadWeight: totalWeight,
                        length: 20,
                        breadth: 20,
                        height: 10,
                        qty: fixedItems.reduce((sum, item) => sum + item.quantity, 0),
                        discount: 0,
                        measureUnit: "cm",
                        products: fixedItems.map((item, index) => {
                            const itemSubtotal = item.price * item.quantity;
                            const itemShipping = index === fixedItems.length - 1
                                ? shippingCharge - fixedItems.slice(0, -1).reduce((sum, p) => sum + ((p.price * p.quantity) / subtotal) * shippingCharge, 0)
                                : ((itemSubtotal / subtotal) * shippingCharge);
                            const finalUnitPrice = (itemSubtotal + itemShipping) / item.quantity;
                            return {
                                name: item.name,
                                category: item.category || "Fashion",
                                sku: item.productId.toString(),
                                hsnCode: item.hsnCode || "6206",
                                qty: item.quantity,
                                unitPrice: Number(finalUnitPrice.toFixed(2)),
                                sellingPrice: Number(finalUnitPrice.toFixed(2)),
                                totalPrice: Number((itemSubtotal + itemShipping).toFixed(2)),
                                discount: 0,
                                unitTax: 0,
                                totalDiscount: 0,
                                weightUnit: "Kg",
                                deadWeight: totalWeight,
                                length: 20,
                                breadth: 20,
                                height: 10,
                                measureUnit: "cm",
                                images: item.image ? [item.image] : []
                            };
                        }),
                        codInfo: { isCod: false, collectableAmount: 0, invoiceValue: amount },
                        podInfo: { isPod: false },
                        insurance: false
                    }],
                    orderType: "B2C",
                    transit: "FORWARD",
                    courierPartner: "",
                    courierPartnerServices: "",
                    serviceMode: "AIR",
                    giftCharges: 0,
                    shippingCharges: 0,
                    transactionCharges: 0,
                    advanceAmountPaid: 0,
                    servicePriority: "cheapest",
                    source: "API",
                    qcType: "DoorStep",
                    returnReason: "",
                    orderFutureDate: "",
                    pickupDate: "",
                    gstNumber: "",
                    childGstNumber: "",
                    parentId: "",
                    childId: "",
                    orderId: newOrder._id.toString(),
                    eWayBillNo: "",
                    brandName: "DudeDice",
                    brandLogo: process.env.BRAND_LOGO || ""
                };

                let shipmentResponse = null;
                let isDraft = false;

                try {
                    shipmentResponse = await placeSingleOrder(shipyaariPayload);
                } catch (err) {
                    const message = JSON.stringify(err).toLowerCase();
                    if (message.includes("wallet")) {
                        try {
                            shipmentResponse = await placeDraftOrder(shipyaariPayload);
                            isDraft = true;
                        } catch (draftErr) {
                            console.error("Draft order failed:", draftErr);
                            newOrder.orderStatus = "PLACED";
                            newOrder.shipyaariStatus = "PENDING_BOOKING";
                            newOrder.shipyaariPayload = shipyaariPayload;
                            await newOrder.save();
                        }
                    } else {
                        console.error("Shipyaari order error:", err);
                    }
                }

                if (shipmentResponse) {
                    const shipment = shipmentResponse.data[0];
                    const orderId = shipment.orderId || "";
                    const shipyaariId = shipment.shipyaariId || "";
                    const awb = shipment.awbs?.[0]?.tracking?.awb || "";
                    const trackingStatus = shipment.awbs?.[0]?.tracking?.status?.[0]?.currentStatus || (isDraft ? "DRAFT" : "BOOKED");
                    const trackingRemark = shipment.awbs?.[0]?.tracking?.status?.[0]?.description || "";
                    const courierName = shipment.awbs?.[0]?.charges?.partnerName || "";
                    const courierService = shipment.awbs?.[0]?.charges?.partnerServiceName || "";

                    newOrder.shipyaari = {
                        orderId,
                        shipmentId: shipyaariId,
                        awb,
                        courierName,
                        courierId: courierService,
                        trackingStatus,
                        trackingRemark,
                        trackingUrl: "",
                        labelUrl: "",
                        invoiceUrl: "",
                        shipyaariInvoiceUrl: "",
                        manifestUrl: "",
                        pickupRequested: true,
                        pickupStatus: isDraft ? "Draft" : "Booked",
                        deliveredAt: null,
                        cancelledAt: null,
                        isSynced: true,
                        lastSyncedAt: new Date(),
                        response: shipment
                    };

                    let shipyaariInvoice = null;

                    if (!isDraft && awb) {
                        try {
                            await generateLabel([awb]);
                        } catch (err) {
                            console.error("Label generation error:", err.message);
                        }

                        try {
                            shipyaariInvoice = await generateShipyaariInvoice([awb]);
                        } catch (err) {
                            console.error("Shipyaari invoice error:", err.message);
                        }

                        try {
                            invoice = await generateInvoice({
                                order: newOrder,
                                invoiceNumber: `INV-${newOrder._id.toString().slice(-8).toUpperCase()}`,
                                invoiceDate: new Date().toLocaleDateString("en-IN")
                            });
                        } catch (err) {
                            console.error("Custom invoice error:", err.message);
                        }

                        try {
                            await generateManifest([awb]);
                        } catch (err) {
                            console.error("Manifest error:", err.message);
                        }
                    }

                    newOrder.shipyaari.invoiceUrl = invoice?.invoiceUrl || "";
                    newOrder.shipyaari.shipyaariInvoiceUrl = shipyaariInvoice?.invoiceUrl || "";
                    await newOrder.save();
                }
            } catch (err) {
                console.error("Shipyaari processing error:", err);
            }

            try {
                await redisClient.del("products:list");
                for (const item of fixedItems) {
                    await redisClient.del(`product:${item.productId}`);
                }
            } catch (err) {
                console.error("Redis error:", err.message);
            }

            try {
                await userModel.findByIdAndUpdate(userId, { cartData: {} });
            } catch (err) {
                console.error("Cart clear error:", err.message);
            }

            try {
                const user = await userModel.findById(userId);
                const orderTable = generateOrderTable(fixedItems);
                let internalEmails = [process.env.ADMIN_EMAIL];
                if (hasAccessoriesProduct && process.env.PARTNER_EMAIL) {
                    internalEmails.push(process.env.PARTNER_EMAIL);
                }

                try {
                    await sendEmail({
                        to: internalEmails,
                        subject: `💳 New Paid Order - ${newOrder._id}`,
                        html: `
                            <h2>Payment Successful</h2>
                            <p><b>Order ID:</b> ${newOrder._id}</p>
                            <p><b>Total:</b> ₹${amount}</p>
                            <p><b>Payment:</b> Razorpay</p>
                            <h3>Customer Details</h3>
                            <p>
                                ${user.firstName} ${user.lastName}<br/>
                                ${user.email}<br/>
                                ${orderAddress.phone}
                            </p>
                            <h3>Shipping Address</h3>
                            <p>
                                ${orderAddress.street}<br/>
                                ${orderAddress.city}, ${orderAddress.state}<br/>
                                ${orderAddress.country} - ${orderAddress.zipcode}
                            </p>
                            <h3>Order Items</h3>
                            ${orderTable}
                        `
                    });
                    console.log("Admin email sent");
                } catch (err) {
                    console.error("Payment admin email error:", err.message);
                }

                try {
                    await sendEmail({
                        to: user.email,
                        subject: "✅ Payment Successful – DudeDice",
                        html: `
                            <h2>Hello ${user.firstName}</h2>
                            <p>Your payment has been received successfully.</p>
                            <p><b>Order ID:</b> ${newOrder._id}</p>
                            ${orderTable}
                            <p>🚚 Delivery in 7–10 working days</p>
                        `
                    });
                    console.log("User email sent");
                } catch (err) {
                    console.error("User email error:", err.message);
                }

            } catch (err) {
                console.error("Email step error:", err);
            }
        });

    } catch (error) {
        console.error("Verify Razorpay error:", error);
        return res.status(500).json({
            success: false,
            message: error.message || "Something went wrong while verifying payment."
        });
    }
};

const cancelOrder = async (req, res) => {
  try {
    const { orderId, itemId, size } = req.body;

    const order = await orderModel.findById(orderId);

    if (!order) {
      return res.json({
        success: false,
        message: "Order not found",
      });
    }

    const item = order.items.find(
      (i) =>
        i._id.toString() === itemId &&
        i.size === size
    );

    if (!item) {
      return res.json({
        success: false,
        message: "Item not found in order",
      });
    }

    const trackingStatus = order.shipyaari?.trackingStatus || "";

    if (
      [
        "Delivered",
        "Cancelled",
        "OutForDelivery",
        "Shipped",
        "InTransit",
      ].includes(item.status)
    ) {
      return res.json({
        success: false,
        message: `Cannot cancel ${item.status} item`,
      });
    }

    if (
      [
        "OUT FOR DELIVERY",
        "OUT_FOR_DELIVERY",
        "SHIPPED",
        "IN TRANSIT",
        "IN_TRANSIT",
        "DELIVERED",
      ].includes(trackingStatus.toUpperCase())
    ) {
      return res.json({
        success: false,
        message: `Order cannot be cancelled. Current status is ${trackingStatus}`,
      });
    }

    if (order.shipyaari?.awb) {
      const shipyaariResponse = await cancelShipment([
        order.shipyaari.awb,
      ]);

      if (!shipyaariResponse.success) {
        return res.json({
          success: false,
          message:
            shipyaariResponse.message ||
            "Shipyaari cancellation failed",
        });
      }

      order.shipyaari.trackingStatus = "CANCEL REQUESTED";
      order.shipyaari.cancelledAt = new Date();
      order.shipyaari.lastSyncedAt = new Date();

      await order.save();
    }

    await productModel.findByIdAndUpdate(item.productId, {
      $inc: {
        availableQuantity: item.quantity,
      },
    });

    await redisClient.del("products:list");
    await redisClient.del(`product:${item.productId}`);

    await orderModel.updateOne(
      {
        _id: orderId,
      },
      {
        $set: {
          "items.$[elem].status": "Cancelled",
          "items.$[elem].cancelledBy": "USER",
          cancelledBy: "USER",
        },
      },
      {
        arrayFilters: [
          {
            "elem._id": itemId,
            "elem.size": size,
          },
        ],
      }
    );

    const updatedOrder = await orderModel.findById(orderId);

    const cancelledItem = updatedOrder.items.find(
      (i) =>
        i._id.toString() === itemId &&
        i.size === size
    );

    const emailOrder = {
      ...updatedOrder.toObject(),
      items: [cancelledItem],
    };

    const cancelDate = new Date().toLocaleString("en-IN", {
      dateStyle: "medium",
      timeStyle: "short",
    });

    const refundStatus = updatedOrder.payment
      ? "Refund Initiated"
      : "No Refund Required";

    res.json({
      success: true,
      message: "Cancellation request submitted successfully",
    });

    setImmediate(async () => {
      try {
        const user = await userModel.findById(
          updatedOrder.userId
        );

        await sendCancelOrderEmails({
          order: emailOrder,
          user,
          refundStatus,
          cancelDate,
          cancelledBy: "Customer",
        });

        console.log(
          `✅ Background cancel emails sent for Order ${updatedOrder._id}`
        );
      } catch (error) {
        console.log(
          "Background Cancel Email Error:",
          error
        );
      }
    });
  } catch (error) {
    console.log("Cancel Order Error:", error);

    return res.status(500).json({
      success: false,
      message: "Internal Server Error",
    });
  }
};

const allOrders = async (req, res) => {
    try {
        const orders = await orderModel.find({}).sort({ createdAt: -1 });
        const updatedOrders = [];

        for (const order of orders) {
            let orderType = "Arif Products";

            for (const item of order.items) {
                if (item.accessories === "Accessories") {
                    orderType = "Avish Orders";
                    break;
                }

                const product = await productModel.findById(item.productId);
                if (product && product.accessories === "Accessories") {
                    orderType = "Avish Orders";
                    break;
                }
            }

            updatedOrders.push({
                ...order._doc,
                orderType
            });
        }

        res.json({ success: true, orders: updatedOrders });

    } catch (error) {
        console.error("All orders error:", error);
        res.json({ success: false, message: error.message });
    }
};

const userOrders = async (req, res) => {
    try {
        const orders = await orderModel
            .find({ userId: req.user._id })
            .sort({ createdAt: -1 });

        res.json({ success: true, orders });

    } catch (error) {
        console.error("User orders error:", error);
        res.status(500).json({ success: false, message: "Failed to fetch orders" });
    }
};

const orderDetails = async (req, res) => {
    try {
        const { userId } = req.params;
        const response = await orderModel.find({ userId });
        res.json({ success: true, response });

    } catch (error) {
        console.error("Order details error:", error);
        res.json({ success: false, message: error.message });
    }
};

const placeOrderStripe = async (req, res) => {
};

const dashboardStats = async (req, res) => {
    try {
        const totalOrders = await orderModel.countDocuments();
        const totalProducts = await productModel.countDocuments();
        const totalUsers = await userModel.countDocuments();
 
        const orders = await orderModel.find({}).sort({ createdAt: -1 });
 
        let totalRevenue = 0;
        let codRevenue = 0;
        let onlineRevenue = 0;
 
        const paymentMethods = {
            COD: 0,
            Razorpay: 0
        };
 
        const statusStats = {
            OrderPlaced: 0,
            Packing: 0,
            Shipped: 0,
            OutForDelivery: 0,
            Delivered: 0,
            Cancelled: 0
        };
 
        // last 7 days revenue trend (based on order.date, same field placeOrder sets)
        const trendDays = 7;
        const revenueTrendMap = {};
        for (let i = trendDays - 1; i >= 0; i--) {
            const d = new Date();
            d.setDate(d.getDate() - i);
            const key = d.toISOString().slice(0, 10); // YYYY-MM-DD
            revenueTrendMap[key] = 0;
        }
 
        for (const order of orders) {
            if (order.paymentMethod === "COD") {
                paymentMethods.COD++;
            } else if (order.paymentMethod === "Razorpay") {
                paymentMethods.Razorpay++;
            }
 
            // Revenue sirf Delivered items se count hoga, order.amount se nahi -
            // ek order me kuch items Delivered ho sakte hain aur kuch nahi.
            let deliveredAmountForOrder = 0;
 
            for (const item of order.items || []) {
                if (statusStats[item.status] !== undefined) {
                    statusStats[item.status]++;
                }
 
                if (item.status === "Delivered") {
                    const itemAmount = (item.price || 0) * (item.quantity || 0);
                    deliveredAmountForOrder += itemAmount;
                }
            }
 
            if (deliveredAmountForOrder > 0) {
                totalRevenue += deliveredAmountForOrder;
 
                if (order.paymentMethod === "COD") {
                    codRevenue += deliveredAmountForOrder;
                } else if (order.paymentMethod === "Razorpay") {
                    onlineRevenue += deliveredAmountForOrder;
                }
 
                const orderDate = order.date ? new Date(order.date) : order.createdAt;
                if (orderDate) {
                    const key = new Date(orderDate).toISOString().slice(0, 10);
                    if (revenueTrendMap[key] !== undefined) {
                        revenueTrendMap[key] += deliveredAmountForOrder;
                    }
                }
            }
        }
 
        const revenueTrend = Object.entries(revenueTrendMap).map(([date, revenue]) => ({
            date,
            revenue
        }));
 
        // low stock products (uses availableQuantity, same field placeOrder decrements)
        const lowStockProducts = await productModel
            .find({ availableQuantity: { $lte: 5 } })
            .select("name availableQuantity image")
            .sort({ availableQuantity: 1 })
            .limit(10);
 
        const recentOrders = orders.slice(0, 5).map(order => ({
            _id: order._id,
            amount: order.amount,
            paymentMethod: order.paymentMethod,
            payment: order.payment,
            itemsCount: order.items?.length || 0,
            firstItemName: order.items?.[0]?.name || "",
            status: order.items?.[0]?.status || "OrderPlaced",
            date: order.date || order.createdAt
        }));
 
        res.json({
            success: true,
            stats: {
                totalOrders,
                totalProducts,
                totalUsers,
                totalRevenue,
                codRevenue,
                onlineRevenue
            },
            paymentMethods,
            statusStats,
            revenueTrend,
            lowStockProducts,
            recentOrders
        });
 
    } catch (error) {
        console.error("Dashboard stats error:", error);
        res.json({ success: false, message: error.message });
    }
};

export {placeOrderStripe,allOrders,userOrders,orderDetails,cancelOrder,dashboardStats}