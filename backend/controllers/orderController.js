import mongoose from "mongoose";
import orderModel from "../models/orderModel.js";
import productModel from "../models/productModel.js";
import userModel from "../models/userModel.js";
import razorpay from 'razorpay'
import crypto from "crypto";
import { sendEmail } from "../utils/mailer.js";



// global declaration
const currency ='inr'
const deliveryCharge=10

// gateway initilaztion
const razorpayInstance = new razorpay({
  key_id : process.env.RAZORPAY_KEY_ID,
  key_secret: process.env.RAZORPAY_KEY_SECRET
})

// placing order using COD (cash on delivery)
const placeOrder = async (req, res) => {
  try {
    // ✅ USER FROM JWT
    const userId = req.user._id;

    const { items, amount, address, orderFrom } = req.body;

    /**
     * 🔥 IMPORTANT
     * We FIX items here and make sure image (Cloudinary URL)
     * is saved inside the order
     */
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

// placing order using stripe 
const placeOrderStripe = async (req,res)=>{
};

// placing order using razorpay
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

// All orders data for admin panel
const allOrders= async (req,res)=>{
  try {
    const orders = await orderModel.find({})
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

// user Order data for frontend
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