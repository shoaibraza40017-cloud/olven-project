import mongoose from "mongoose";
import orderModel from "../models/orderModel.js";
import productModel from "../models/productModel.js";
import userModel from "../models/userModel.js";
import razorpay from 'razorpay'
import crypto from "crypto";
import { sendEmail } from "../utils/mailer.js";




const currency ='inr'
const deliveryCharge=41

const razorpayInstance = new razorpay({
  key_id : process.env.RAZORPAY_KEY_ID,
  key_secret: process.env.RAZORPAY_KEY_SECRET
})

/*
const placeOrder = async (req, res) => {
  try {
    // ✅ USER FROM JWT
    const userId = req.user._id;

    const { items, amount, address, orderFrom } = req.body;
    const fixedItems = [];

for (const item of items) {
  const product = await productModel.findById(item._id);

  if (!product) {
    return res.status(404).json({
      success: false,
      message: "Product not found"
    });
  }

  fixedItems.push({
    productId: product._id,
    name: product.name,
    price: product.price,
    quantity: item.quantity,
    size: item.size || "",
    image: product.image,        // ✅ ALWAYS PRESENT (ARRAY)
    status: "OrderPlaced",
    cancelledBy: null
  });
}

    // ================= CREATE ORDER =================
    const newOrder = new orderModel({
      userId,
      items: fixedItems,
      amount,
      address,
      paymentMethod: "COD",
      payment: false,
      orderFrom,
      date: Date.now(),
    });

    await newOrder.save();

    // Generate order table for email
    const orderTable = generateOrderTable(fixedItems);

    // ================= ADMIN EMAIL =================
    const internalEmails =
      orderFrom === "COLLABORATOR"
        ? [process.env.ADMIN_EMAIL, process.env.PARTNER_EMAIL]
        : [process.env.ADMIN_EMAIL];

    await sendEmail({
      to: internalEmails,
      subject: "🛒 New Order Received",
      html: `
        <h2>New Order Placed</h2>
        <p><b>Order ID:</b> ${newOrder._id}</p>
        <p><b>Total:</b> ₹${amount}</p>
        <p><b>Address:</b> ${address}</p>
        ${orderTable}
      `,
    });

    // ================= USER EMAIL =================
    const user = await userModel.findById(userId);

    await sendEmail({
      to: user.email,
      subject: "✅ Order Confirmed – DudeDice",
      html: `
        <h2>Hello ${user.firstName} 👋</h2>
        <p>Your order has been placed successfully.</p>
        <p><b>Order ID:</b> ${newOrder._id}</p>
        <p><b>Total:</b> ₹${amount}</p>
        ${orderTable}
        <p>🚚 Delivery in <b>7–10 working days</b></p>
      `,
    });

    // ================= CLEAR CART =================
    user.cartData = {};
    await user.save();

    return res.json({
      success: true,
      message: "Order placed successfully",
    });

  } catch (error) {
    console.error("Place order error:", error);
    return res.status(500).json({
      success: false,
      message: "Order placement failed",
    });
  }
};
*/


const placeOrder = async (req, res) => {
  try {
    const userId = req.user._id;
    const { items, amount, address, orderFrom } = req.body;

    const fixedItems = [];
    let hasAccessoriesProduct = false; // ✅ FLAG

    for (const item of items) {
      const product = await productModel.findById(item._id);

      if (!product) {
        return res.status(404).json({
          success: false,
          message: "Product not found",
        });
      }

      // ✅ CHECK IF ACCESSORIES PRODUCT
      if (product.accessories === "Accessories") {
        hasAccessoriesProduct = true;
      }

      fixedItems.push({
        productId: product._id,
        name: product.name,
        price: product.price,
        quantity: item.quantity,
        size: item.size || "",
        image: product.image,
        status: "OrderPlaced",
        cancelledBy: null,
      });
    }

    const newOrder = new orderModel({
      userId,
      items: fixedItems,
      amount,
      address,
      paymentMethod: "COD",
      payment: false,
      orderFrom,
      date: Date.now(),
    });

    await newOrder.save();

    const orderTable = generateOrderTable(fixedItems);

    // ================= EMAIL LOGIC =================
    let internalEmails = [process.env.ADMIN_EMAIL];

    if (hasAccessoriesProduct) {
      internalEmails.push(process.env.PARTNER_EMAIL);
    }

    // ================= ADMIN / PARTNER EMAIL =================
    await sendEmail({
      to: internalEmails,
      subject: "🛒 New Order Received",
      html: `
        <h2>New Order Placed</h2>
        <p><b>Order ID:</b> ${newOrder._id}</p>
        <p><b>Total:</b> ₹${amount}</p>
        <p><b>Address:</b> ${address}</p>
        ${orderTable}
      `,
    });

    // ================= USER EMAIL =================
    const user = await userModel.findById(userId);

    await sendEmail({
      to: user.email,
      subject: "✅ Order Confirmed – DudeDice",
      html: `
        <h2>Hello ${user.firstName} 👋</h2>
        <p>Your order has been placed successfully.</p>
        <p><b>Order ID:</b> ${newOrder._id}</p>
        <p><b>Total:</b> ₹${amount}</p>
        ${orderTable}
        <p>🚚 Delivery in <b>7–10 working days</b></p>
      `,
    });

    user.cartData = {};
    await user.save();

    return res.json({
      success: true,
      message: "Order placed successfully",
    });
  } catch (error) {
    console.error("Place order error:", error);
    return res.status(500).json({
      success: false,
      message: "Order placement failed",
    });
  }
};

const placeOrderStripe = async (req,res)=>{
};


const placeOrderRazorpay = async (req, res) => {
  try {
    const userId = req.user._id;
    const { items, amount, address, orderFrom } = req.body;

    const fixedItems = [];

    for (const item of items) {

      const product = await productModel.findById(item._id);

      if (!product) {
        return res.status(404).json({
          success: false,
          message: "Product not found"
        });
      }

      fixedItems.push({
        productId: product._id,      // ✅ FIXED
        name: product.name,
        price: product.price,
        quantity: item.quantity,
        size: item.size,
        image: product.image,
        status: "OrderPlaced"
      });
    }

    const newOrder = new orderModel({
      userId,
      items: fixedItems,   // ✅ USE FIXED ITEMS
      amount,
      address,
      paymentMethod: "Razorpay",
      payment: false,
      orderFrom,
      date: Date.now()
    });

    await newOrder.save();

    const options = {
      amount: amount * 100,
      currency: "INR",
      receipt: newOrder._id.toString()
    };

    const razorpayOrder = await razorpayInstance.orders.create(options);

    return res.json({
      success: true,
      order: razorpayOrder,
      dbOrderId: newOrder._id
    });

  } catch (error) {
    console.log("Razorpay error:", error);
    return res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

/*
const verifyRazorpay = async (req, res) => {
  try {
    const userId = req.user._id;

    const {
      razorpay_order_id,
      razorpay_payment_id,
      razorpay_signature,
      dbOrderId
    } = req.body;

    const body = razorpay_order_id + "|" + razorpay_payment_id;

    const expectedSignature = crypto
      .createHmac("sha256", process.env.RAZORPAY_KEY_SECRET)
      .update(body.toString())
      .digest("hex");

    if (expectedSignature !== razorpay_signature) {
      return res.json({
        success: false,
        message: "Payment verification failed"
      });
    }

    // ✅ Mark order as paid
    await orderModel.findByIdAndUpdate(dbOrderId, {
      payment: true
    });

    // ✅ Clear user cart
    await userModel.findByIdAndUpdate(userId, {
      cartData: {}
    });

    return res.json({
      success: true,
      message: "Payment Successful"
    });

  } catch (error) {
    console.log("Verify error:", error);
    return res.status(500).json({
      success: false,
      message: error.message
    });
  }
};
*/

const verifyRazorpay = async (req, res) => {
  try {
    const userId = req.user._id;

    const {
      razorpay_order_id,
      razorpay_payment_id,
      razorpay_signature,
      dbOrderId
    } = req.body;

    const body = razorpay_order_id + "|" + razorpay_payment_id;

    const expectedSignature = crypto
      .createHmac("sha256", process.env.RAZORPAY_KEY_SECRET)
      .update(body.toString())
      .digest("hex");

    if (expectedSignature !== razorpay_signature) {
      return res.json({
        success: false,
        message: "Payment verification failed"
      });
    }

    // ✅ Mark order as paid
    await orderModel.findByIdAndUpdate(dbOrderId, {
      payment: true
    });

    // ✅ Fetch full order with items
    const order = await orderModel.findById(dbOrderId);

    // ✅ Check if Accessories product exists
    let hasAccessoriesProduct = false;

    for (const item of order.items) {
      const product = await productModel.findById(item.productId);
      if (product?.accessories === "Accessories") {
        hasAccessoriesProduct = true;
        break;
      }
    }

    // ✅ Decide internal email recipients
    let internalEmails = [process.env.ADMIN_EMAIL];

    if (hasAccessoriesProduct) {
      internalEmails.push(process.env.PARTNER_EMAIL);
    }

    const orderTable = generateOrderTable(order.items);

    // ================= ADMIN / PARTNER EMAIL =================
    await sendEmail({
      to: internalEmails,
      subject: "💳 New Paid Order Received",
      html: `
        <h2>Payment Successful</h2>
        <p><b>Order ID:</b> ${order._id}</p>
        <p><b>Total:</b> ₹${order.amount}</p>
        ${orderTable}
      `
    });

    // ================= USER EMAIL =================
    const user = await userModel.findById(userId);

    await sendEmail({
      to: user.email,
      subject: "✅ Payment Successful – DudeDice",
      html: `
        <h2>Hello ${user.firstName} 👋</h2>
        <p>Your payment has been received successfully.</p>
        <p><b>Order ID:</b> ${order._id}</p>
        <p><b>Total:</b> ₹${order.amount}</p>
        ${orderTable}
        <p>🚚 Delivery in <b>7–10 working days</b></p>
      `
    });

    // ✅ Clear user cart
    await userModel.findByIdAndUpdate(userId, {
      cartData: {}
    });

    return res.json({
      success: true,
      message: "Payment Successful"
    });

  } catch (error) {
    console.log("Verify error:", error);
    return res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

const generateOrderTable = (items) => {
  return `
    <table border="1" cellpadding="8" cellspacing="0" width="100%">
      <thead>
        <tr>
          <th align="left">Product</th>
          <th align="center">Qty</th>
          <th align="right">Price</th>
          <th align="right">Total</th>
        </tr>
      </thead>
      <tbody>
        ${items.map(item => `
          <tr>
            <td>${item.name}</td>
            <td align="center">${item.quantity}</td>
            <td align="right">₹${item.price}</td>
            <td align="right">₹${item.price * item.quantity}</td>
          </tr>
        `).join("")}
      </tbody>
    </table>
  `;
};

const allOrders= async (req,res)=>{
  try {
    const orders = await orderModel.find({})
    res.json({success:true,orders})
  } catch (error) {
    console.log(error)
    res.json({success:false,message:error.message})
  }
}

const userOrders = async (req, res) => {
  try {
    const orders = await orderModel
      .find({ userId: req.user._id })   // ✅ user from JWT
      .sort({ createdAt: -1 });         // ✅ works now

    res.json({
      success: true,
      orders
    });

  } catch (error) {
    console.log(error);
    res.status(500).json({
      success: false,
      message: "Failed to fetch orders"
    });
  }
};

const orderDetails =async (req,res)=>{
  try {

    console.log("isinide the orderdetailas");
    
    const {userId} = req.params;
    console.log(userId)
  
    const response = await orderModel.find({userId})
    console.log(response);
    res.json({success:true,response})

  } catch (error) {
     console.log(error)
    res.json({success:false,message:error.message})
  }
}

const updateStatus = async (req, res) => {
  try {
    const { orderId, itemId, status } = req.body;

    const order = await orderModel.findById(orderId);
    if (!order) {
      return res.json({ success: false, message: "Order not found" });
    }

    const item = order.items.find(i => i._id.toString() === itemId);
    if (!item) {
      return res.json({ success: false, message: "Item not found" });
    }

    // ❌ ADMIN cannot touch user-cancelled item
    if (item.status === "Cancelled" && item.cancelledBy === "USER") {
      return res.json({
        success: false,
        message: "User cancelled this item. Admin cannot update it."
      });
    }

    // ✅ Update status
    await orderModel.updateOne(
      { _id: orderId },
      { $set: { "items.$[elem].status": status } },
      { arrayFilters: [{ "elem._id": itemId }] }
    );

    item.status = status;
    order.status = status;
    await order.save();

    res.json({ success: true, message: "Status Updated" });

  } catch (error) {
    res.json({ success: false, message: error.message });
  }
};

const cancelOrder = async (req, res) => {
  try {
    const { orderId, itemId, size } = req.body;

    const order = await orderModel.findById(orderId);
    if (!order) {
      return res.json({ success: false, message: "Order not found" });
    }

    const item = order.items.find(
      i => i._id.toString() === itemId && i.size === size
    );

    if (!item) {
      return res.json({ success: false, message: "Item not found in order" });
    }

    if (["Delivered", "Cancelled"].includes(item.status)) {
      return res.json({
        success: false,
        message: `Cannot cancel ${item.status} item`
      });
    }

    // ✅ Restock only if shipped
    if (["Shipped", "OutForDelivery"].includes(item.status)) {
      await productModel.findByIdAndUpdate(item.productId, {
        $inc: { availableQuantity: item.quantity }
      });
    }

    // ✅ Cancel item
    await orderModel.updateOne(
      { _id: orderId },
      { $set: { "items.$[elem].status": "Cancelled" } },
      { arrayFilters: [{ "elem._id": itemId, "elem.size": size }] }
    );

    res.json({
      success: true,
      message: "Item cancelled successfully"
    });

  } catch (error) {
    console.log("Cancel Order Error:", error);
    res.json({ success: false, message: "Internal Server Error" });
  }
};

export {placeOrder,placeOrderStripe,placeOrderRazorpay,verifyRazorpay,allOrders,userOrders,orderDetails,updateStatus,cancelOrder}