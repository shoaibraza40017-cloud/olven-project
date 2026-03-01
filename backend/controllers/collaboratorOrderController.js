import mongoose from "mongoose";

import collaboratorOrderModel from "../models/collabroratorOrderModel.js";
import productModel from "../models/collaboratorProductModel.js";
import userModel from "../models/userModel.js";
import CollaboratorCart from "../models/CollaboratorCartModel.js";

import Razorpay from "razorpay";
import crypto from "crypto";
import { sendEmail } from "../utils/mailer.js";



// global declaration
const currency ='inr'
const deliveryCharge=10

// gateway initilaztion
const razorpayInstance = new Razorpay({
  key_id : process.env.RAZORPAY_KEY_ID,
  key_secret: process.env.RAZORPAY_KEY_SECRET
})

// placing order using COD (cash on delivery)
const placeOrder = async (req, res) => {
  try {
    const userId = req.user._id;
    const { amount, address } = req.body;

    const cart = await CollaboratorCart.findOne({ userId });

    if (!cart || !cart.cartData || Object.keys(cart.cartData).length === 0) {
      return res.status(400).json({
        success: false,
        message: "Cart is empty",
      });
    }

    const fixedItems = [];

    for (const productId of Object.keys(cart.cartData)) {

  // 🚫 Skip invalid ObjectId like "Tshirt-101"
  if (!mongoose.Types.ObjectId.isValid(productId)) {
    console.log("Skipping invalid cart key:", productId);
    continue;
  }

  const product = await productModel.findById(productId);

  if (!product) continue;

  const sizeMap = cart.cartData[productId];

  for (const size of Object.keys(sizeMap)) {
    fixedItems.push({
      productId: product._id,
      name: product.name,
      price: product.price,
      quantity: sizeMap[size],
      size,
      image: product.image,
      status: "OrderPlaced",
    });
  }
}

    if (fixedItems.length === 0) {
      return res.status(400).json({
        success: false,
        message: "No valid items found in cart",
      });
    }

    const newOrder = new productModel({
      userId,
      items: fixedItems,
      amount,
      address,
      paymentMethod: "COD",
      payment: false,
      date: Date.now(),
    });

    await newOrder.save();

    cart.cartData = {};
    await cart.save();

    return res.json({
      success: true,
      message: "COD order placed successfully",
    });

  } catch (error) {
    console.error("🔥 Place order error:", error);
    return res.status(500).json({
      success: false,
      message: "Order placement failed",
    });
  }
};

// placing order using stripe 
const placeOrderStripe = async (req,res)=>{
};

// placing order using razorpay
const placeOrderRazorpay = async (req, res) => {
  try {
    const userId = req.user._id;
    const { amount, address } = req.body;

    const cart = await CollaboratorCart.findOne({ userId });
    if (!cart || !cart.cartData) {
      return res.status(400).json({ success: false, message: "Cart empty" });
    }

    const fixedItems = [];

    for (const parentId of Object.keys(cart.cartData)) {
      const product = await collaboratorOrderModel.findOne({
        $or: [
          { parentId },
          { productCode: parentId },
          { _id: mongoose.Types.ObjectId.isValid(parentId) ? parentId : null },
        ],
      });

      if (!product) continue;

      for (const size of Object.keys(cart.cartData[parentId])) {
        fixedItems.push({
          productId: product._id,
          name: product.name,
          price: product.price,
          quantity: cart.cartData[parentId][size],
          size,
          image: product.image,
          status: "OrderPlaced",
        });
      }
    }

    const newOrder = new collaboratorOrderModel({
      userId,
      items: fixedItems,
      amount,
      address,
      paymentMethod: "Razorpay",
      payment: false,
      date: Date.now(),
    });

    await newOrder.save();

    const razorpayOrder = await razorpayInstance.orders.create({
      amount: amount * 100,
      currency: "INR",
      receipt: newOrder._id.toString(),
    });

    res.json({
      success: true,
      order: razorpayOrder,
      mongoOrderId: newOrder._id,
    });

  } catch (error) {
    console.error("Razorpay Order Error:", error);
    res.status(500).json({ success: false, message: error.message });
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

const verifyRazorpay = async (req, res) => {
  try {
    const userId = req.user._id;

    const {
      razorpay_order_id,
      razorpay_payment_id,
      razorpay_signature,
      orderId // your MongoDB order ID
    } = req.body;

    // 🔐 Generate signature
    const body = razorpay_order_id + "|" + razorpay_payment_id;

    const expectedSignature = crypto
      .createHmac("sha256", process.env.RAZORPAY_KEY_SECRET)
      .update(body.toString())
      .digest("hex");

    // ❌ Signature mismatch
    if (expectedSignature !== razorpay_signature) {
      return res.status(400).json({
        success: false,
        message: "Payment verification failed"
      });
    }

    // ✅ Mark order as paid
    await collaboratorOrderModel.findByIdAndUpdate(orderId, {
      payment: true
    });

    // ✅ Clear cart
    await collaboratorOrderModel.findByIdAndUpdate(userId, {
      cartData: {}
    });

    return res.json({
      success: true,
      message: "Payment verified successfully"
    });

  } catch (error) {
    console.log("Verify Razorpay Error:", error);
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};
// All orders data for admin panel
const allOrders= async (req,res)=>{
  try {
    const orders = await collaboratorOrderModel.find({})
    res.json({success:true,orders})
  } catch (error) {
    console.log(error)
    res.json({success:false,message:error.message})
  }
}

/*
const userOrders = async (req, res) => {
  try {
    const orders = await orderModel
      .find({ userId: req.user._id })   // ✅ FROM JWT
      .sort({ createdAt: -1 });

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
*/

const userOrders = async (req, res) => {
  try {
    const orders = await collaboratorOrderModel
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

// user Order data for frontend
const orderDetails =async (req,res)=>{
  try {

    console.log("isinide the orderdetailas");
    
    const {userId} = req.params;
    console.log(userId)
  
    const response = await collaboratorOrderModel.find({userId})
    console.log(response);
    res.json({success:true,response})

  } catch (error) {
     console.log(error)
    res.json({success:false,message:error.message})
  }
}

/*
const updateStatus = async (req, res) => {
  try {
    const { orderId, itemId, status } = req.body;

    console.log("status::", status);

    // 1️⃣ Find order
    const order = await orderModel.findById(orderId);
    if (!order) {
      return res.json({ success: false, message: "Order not found" });
    }

    // 2️⃣ Update item-level status
    await orderModel.updateOne(
      { _id: orderId },
      { $set: { "items.$[elem].status": status } },
      { arrayFilters: [{ "elem._id": itemId }] }
    );

    // 3️⃣ Update parent order status
    order.status = status;
    await order.save();

    // 4️⃣ Stock management
    if (status === "Shipped") {
      const product = await productModel.findById(itemId);
      if (product) {
        await productModel.findByIdAndUpdate(
          itemId,
          { $inc: { availableQuantity: -1 } }
        );
      }
    }

    // 5️⃣ Fetch USER FROM ORDER (NOT REQUEST)
    const user = await userModel.findById(order.userId);
    if (user) {
      await sendEmail({
        to: user.email,
        subject: "DudeDice - Order Status Update",
        html: `
          <h1>Hello ${user.name || ""}</h1>
          <p>Your order <b>${orderId}</b> status is now <b>${status}</b>.</p>
        `
      });
    }

    res.json({ success: true, message: "Status Updated" });

  } catch (error) {
    console.error(error);
    res.json({ success: false, message: error.message });
  }
};
*/

const updateStatus = async (req, res) => {
  try {
    const { orderId, itemId, status } = req.body;

    const order = await collaboratorOrderModel.findById(orderId);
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
    await collaboratorOrderModel.updateOne(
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


/*
// const cancelOrder = async (req, res) => {
//   try {
//     const { orderId, itemId ,size } = req.body;
 
//     const order = await orderModel.findById(orderId);
//     if (!order) {
//        console.log("Order not found for ID:", orderId); // <-- Log this
//       return res.json({ success: false, message: "Order not found" });
//     }
 
//     // const item = order.items.find(item => item._id.toString() === itemId);
//     const item = order.items.find(
//       (i) => i._id.toString() === itemId && i.size === size
//     );
 
 
//     console.log("below is item")
//     console.log(item)
//     if (!item) {
//       return res.json({ success: false, message: "Item not found in order" });
//     }
 
//     // Disallow cancelling if already delivered or cancelled
//     if (item.status === 'Delivered' || item.status === 'Cancelled') {
//       return res.json({ success: false, message: `Cannot cancel a ${item.status} item.` });
//     }
 
//     // Restock the quantity if item is shipped or out for delivery
//     if (item.status === 'Shipped' || item.status === 'OutForDelivery') {
//       await productModel.findByIdAndUpdate(item._id, {
//         $inc: { availableQuantity: item.quantity }
//       });
//     }
 
//     // Update item status to "Cancelled"
//     await orderModel.updateOne(
//       { _id: orderId },
//       { $set: { "items.$[elem].status": "Cancelled" } },
//       { arrayFilters: [{ "elem._id": itemId,"elem.size": size }] }
//     );
 
//     return res.json({ success: true, message: 'Item cancelled successfully' });
 
//   } catch (error) {
//     console.log("Cancel Order Error:", error);
//     res.json({ success: false, message: "Internal Server Error" });
//   }
// };
*/


// const updateStatus = async (req, res) => {
//   try {
//     const { orderId, itemId, status } = req.body;

//     if (status === "Cancelled") {
//       return res.json({
//         success: false,
//         message: "Use cancel API for cancellation",
//       });
//     }

//     const order = await orderModel.findById(orderId);
//     if (!order) {
//       return res.json({ success: false, message: "Order not found" });
//     }

//     const item = order.items.find(
//       i => i._id.toString() === itemId
//     );

//     if (!item) {
//       return res.json({ success: false, message: "Item not found" });
//     }

//     if (["Cancelled", "Delivered"].includes(item.status)) {
//       return res.json({
//         success: false,
//         message: `Item already ${item.status}`,
//       });
//     }

//     if (status === "Shipped" && item.productId) {
//       await productModel.findByIdAndUpdate(item.productId, {
//         $inc: { availableQuantity: -item.quantity },
//       });
//     }

//     await orderModel.updateOne(
//       { _id: orderId },
//       { $set: { "items.$[elem].status": status } },
//       {
//         arrayFilters: [{ "elem._id": itemId }],
//       }
//     );

//     return res.json({
//       success: true,
//       message: "Status updated successfully",
//     });

//   } catch (error) {
//     console.error("Update status error:", error);
//     return res.json({
//       success: false,
//       message: error.message,
//     });
//   }
// };

/*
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
*/

const cancelOrder = async (req, res) => {
  try {
    const { orderId, itemId, size } = req.body;

    const order = await collaboratorOrderModel.findById(orderId);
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
      await collaboratorOrderModel.findByIdAndUpdate(item.productId, {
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