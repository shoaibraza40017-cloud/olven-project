import crypto from "crypto";
import razorpay from "razorpay";
import { v2 as cloudinary } from "cloudinary";
import streamifier from "streamifier";
import customOrderModel from "../models/customOrderModel.js";
import userModel from "../models/userModel.js";
import productModel from "../models/productModel.js";
import { sendEmail } from "../utils/mailer.js";
import { placeSingleOrder, placeDraftOrder } from "../services/shipyaariService.js";

const razorpayInstance = new razorpay({
  key_id: process.env.RAZORPAY_KEY_ID,
  key_secret: process.env.RAZORPAY_KEY_SECRET,
});

const uploadDesigns = (files = []) => Promise.all(files.map((file) => new Promise((resolve, reject) => {
  const stream = cloudinary.uploader.upload_stream(
    { folder: "custom_designs", resource_type: "image" },
    (error, result) => error ? reject(error) : resolve(result.secure_url)
  );
  streamifier.createReadStream(file.buffer).pipe(stream);
})));

const buildCustomShipyaariPayload = ({ order, product }) => ({
  pickupDetails: {
    addressType: "warehouse",
    fullAddress: process.env.SHIPPER_ADDRESS,
    pincode: Number(process.env.SHIPPER_PINCODE),
    startTime: "09",
    endTime: "18",
    latitude: process.env.SHIPPER_LATITUDE || "",
    longitude: process.env.SHIPPER_LONGITUDE || "",
    contact: {
      name: process.env.SHIPPER_NAME,
      mobileNo: Number(process.env.SHIPPER_PHONE),
      alternateMobileNo: Number(process.env.SHIPPER_ALT_PHONE || process.env.SHIPPER_PHONE),
    },
  },
  deliveryDetails: {
    addressType: "home",
    fullAddress: order.address.address || "",
    pincode: Number(order.address.pincode),
    startTime: "10",
    endTime: "18",
    latitude: "",
    longitude: "",
    contact: {
      name: order.customerName,
      mobileNo: Number(order.address.phone),
      alternateMobileNo: Number(order.address.phone),
      email: order.customerEmail,
    },
    gstNumber: "",
  },
  boxInfo: [{
    name: "Custom T-Shirt",
    type: "parcel",
    weightUnit: "Kg",
    deadWeight: Number(product.weight || 0.5),
    length: 20,
    breadth: 20,
    height: 10,
    qty: 1,
    discount: 0,
    measureUnit: "cm",
    products: [{
      name: order.productName,
      category: product.category || "Fashion",
      sku: product._id.toString(),
      hsnCode: product.hsnCode || "6206",
      qty: 1,
      unitPrice: order.amount,
      sellingPrice: order.amount,
      totalPrice: order.amount,
      discount: 0,
      unitTax: 0,
      totalDiscount: 0,
      weightUnit: "Kg",
      deadWeight: Number(product.weight || 0.5),
      length: 20,
      breadth: 20,
      height: 10,
      measureUnit: "cm",
      images: product.image || [],
    }],
    codInfo: {
      isCod: order.paymentMethod === "COD",
      collectableAmount: order.paymentMethod === "COD" ? order.amount : 0,
      invoiceValue: order.amount,
    },
    podInfo: { isPod: false },
    insurance: false,
  }],
  orderType: "B2C",
  transit: "FORWARD",
  courierPartner: "",
  courierPartnerServices: "",
  serviceMode: "AIR",
  giftCharges: 0,
  shippingCharges: 0,
  transactionCharges: 0,
  advanceAmountPaid: order.paymentMethod === "Razorpay" ? order.amount : 0,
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
  orderId: order._id.toString(),
  eWayBillNo: "",
  brandName: "DudeDice",
  brandLogo: process.env.BRAND_LOGO || "",
});

const bookCustomOrder = async (order, product) => {
  const payload = buildCustomShipyaariPayload({ order, product });
  order.shipyaari.status = "PENDING_BOOKING";
  order.shipyaariPayload = payload;
  await order.save();

  try {
    let response;
    try {
      response = await placeSingleOrder(payload);
    } catch (error) {
      response = await placeDraftOrder(payload);
    }
    const shipment = response?.data?.[0];
    if (!shipment) throw new Error("Invalid Shipyaari response");
    order.shipyaari = {
      ...order.shipyaari,
      status: "BOOKED",
      orderId: shipment.orderId || "",
      shipmentId: shipment.shipyaariId || "",
      awb: shipment.awbs?.[0]?.tracking?.awb || "",
      courierName: shipment.awbs?.[0]?.charges?.partnerName || "",
      trackingStatus: shipment.awbs?.[0]?.tracking?.status?.[0]?.currentStatus || "BOOKED",
      trackingData: shipment,
      lastSyncedAt: new Date(),
    };
    order.shipyaariPayload = {};
    await order.save();
  } catch (error) {
    console.error("Custom Shipyaari booking pending:", error?.message || error);
  }
};

export const createCustomPayment = async (req, res) => {
  try {
    const { productId } = req.body;
    const product = await productModel.findById(productId);
    if (!product) return res.status(404).json({ success: false, message: "Product not found" });
    const amount = Number(product.price) + 200;
    if (!Number.isFinite(amount) || amount <= 0) {
      return res.status(400).json({ success: false, message: "Invalid customization amount" });
    }
    const order = await razorpayInstance.orders.create({
      amount: amount * 100,
      currency: "INR",
      receipt: `custom_${Date.now()}`,
    });
    res.json({ success: true, order, amount });
  } catch (error) {
    console.error("Custom payment error:", error);
    res.status(500).json({ success: false, message: "Unable to start payment" });
  }
};

export const verifyCustomOrder = async (req, res) => {
  try {
    const {
      razorpay_order_id, razorpay_payment_id, razorpay_signature,
      productId, customProductName, color, size, designText, placement, address,
    } = req.body;
    const expectedSignature = crypto
      .createHmac("sha256", process.env.RAZORPAY_KEY_SECRET)
      .update(`${razorpay_order_id}|${razorpay_payment_id}`)
      .digest("hex");

    if (expectedSignature !== razorpay_signature) {
      return res.status(400).json({ success: false, message: "Payment verification failed" });
    }

    const user = await userModel.findById(req.user._id).select("-password");
    if (!user) return res.status(404).json({ success: false, message: "User not found" });

    const product = await productModel.findById(productId);
    if (!product) return res.status(404).json({ success: false, message: "Product not found" });
    const numericBasePrice = Number(product.price);
    const amount = numericBasePrice + 200;
    const designImages = await uploadDesigns(req.files);
    const parsedAddress = typeof address === "string" ? JSON.parse(address) : address;
    const order = await customOrderModel.create({
      userId: user._id,
      customerName: `${user.firstName || ""} ${user.lastName || ""}`.trim() || user.name || "Customer",
      customerEmail: user.email,
      productName: customProductName?.trim() || product.name,
      basePrice: numericBasePrice,
      amount,
      color,
      size,
      designText,
      placement,
      designImages,
      address: parsedAddress,
      paymentId: razorpay_payment_id,
      razorpayOrderId: razorpay_order_id,
    });
    await bookCustomOrder(order, product);

    const designLinks = designImages.map((image) => `<li><a href="${image}">${image}</a></li>`).join("");
    const details = `<h2>New Customized T-Shirt Order</h2><p><b>Order ID:</b> ${order._id}</p><p><b>Customer:</b> ${order.customerName} (${order.customerEmail})</p><p><b>Product:</b> ${product.name}</p><p><b>Color / Size:</b> ${color} / ${size}</p><p><b>Placement:</b> ${placement}</p><p><b>Custom text:</b> ${designText || "None"}</p><p><b>Amount Paid:</b> ₹${amount}</p><p><b>Address:</b> ${Object.values(parsedAddress || {}).join(", ")}</p>${designLinks ? `<p><b>Designs:</b></p><ul>${designLinks}</ul>` : ""}`;
    await sendEmail({
      to: process.env.ADMIN_EMAIL,
      subject: `New Customized Order | ${order._id}`,
      html: details,
    });

    res.status(201).json({ success: true, message: "Customized order placed successfully", order });
  } catch (error) {
    console.error("Custom order verification error:", error);
    res.status(500).json({ success: false, message: "Unable to place customized order" });
  }
};

export const placeCustomCodOrder = async (req, res) => {
  try {
    const { productId, customProductName, color, size, designText, placement, address } = req.body;
    const [user, product] = await Promise.all([
      userModel.findById(req.user._id).select("-password"),
      productModel.findById(productId),
    ]);
    if (!user) return res.status(404).json({ success: false, message: "User not found" });
    if (!product) return res.status(404).json({ success: false, message: "Product not found" });

    const parsedAddress = typeof address === "string" ? JSON.parse(address) : address;
    const designImages = await uploadDesigns(req.files);
    const numericBasePrice = Number(product.price);
    const order = await customOrderModel.create({
      userId: user._id,
      customerName: `${user.firstName || ""} ${user.lastName || ""}`.trim() || user.name || "Customer",
      customerEmail: user.email,
      productName: customProductName?.trim() || product.name,
      basePrice: numericBasePrice,
      amount: numericBasePrice + 200,
      color,
      size,
      designText,
      designImages,
      placement,
      address: parsedAddress,
      paymentMethod: "COD",
      orderStatus: "PROCESSING",
    });
    await bookCustomOrder(order, product);

    await sendEmail({
      to: process.env.ADMIN_EMAIL,
      subject: `New Customized COD Order | ${order._id}`,
      html: `<h2>New Customized COD Order</h2><p><b>Order ID:</b> ${order._id}</p><p><b>Customer:</b> ${order.customerName} (${order.customerEmail})</p><p><b>Product:</b> ${product.name}</p><p><b>Color / Size:</b> ${color} / ${size}</p><p><b>Placement:</b> ${placement}</p><p><b>Custom text:</b> ${designText || "None"}</p><p><b>Amount:</b> ₹${order.amount}</p><p><b>Address:</b> ${Object.values(parsedAddress || {}).join(", ")}</p>${designImages.length ? `<p><b>Designs:</b></p><ul>${designImages.map((image) => `<li><a href="${image}">${image}</a></li>`).join("")}</ul>` : ""}`,
    });

    res.status(201).json({ success: true, message: "Customized COD order placed successfully", order });
  } catch (error) {
    console.error("Custom COD order error:", error);
    res.status(500).json({ success: false, message: "Unable to place customized COD order" });
  }
};

export const listCustomOrders = async (req, res) => {
  try {
    const orders = await customOrderModel.find().sort({ createdAt: -1 });
    res.json({ success: true, orders });
  } catch (error) {
    res.status(500).json({ success: false, message: "Unable to fetch customized orders" });
  }
};

export const listMyCustomOrders = async (req, res) => {
  try {
    const orders = await customOrderModel.find({ userId: req.user._id }).sort({ createdAt: -1 });
    res.json({ success: true, orders });
  } catch (error) {
    res.status(500).json({ success: false, message: "Unable to fetch customized orders" });
  }
};

export const updateCustomOrderDelivery = async (req, res) => {
  try {
    const { orderId, status, awb, shipmentId } = req.body;
    const order = await customOrderModel.findById(orderId);
    if (!order) return res.status(404).json({ success: false, message: "Customized order not found" });
    if (status) order.orderStatus = status;
    if (awb !== undefined) order.shipyaari.awb = awb;
    if (shipmentId !== undefined) order.shipyaari.shipmentId = shipmentId;
    if (status) order.shipyaari.trackingStatus = status;
    await order.save();
    res.json({ success: true, message: "Customized order delivery updated", order });
  } catch (error) {
    res.status(500).json({ success: false, message: "Unable to update customized delivery" });
  }
};
