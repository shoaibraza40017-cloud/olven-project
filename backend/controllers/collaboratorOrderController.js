// import mongoose from "mongoose";

// import collaboratorOrderModel from "../models/collabroratorOrderModel.js";
// import productModel from "../models/collaboratorProductModel.js";
// import userModel from "../models/userModel.js";
// import CollaboratorCart from "../models/CollaboratorCartModel.js";

// import Razorpay from "razorpay";
// import crypto from "crypto";
// import { sendEmail } from "../utils/mailer.js";
// import PDFDocument from "pdfkit";



// // global declaration
// const currency ='inr'
// const deliveryCharge=10

// // gateway initilaztion
// const razorpayInstance = new Razorpay({
//   key_id : process.env.RAZORPAY_KEY_ID,
//   key_secret: process.env.RAZORPAY_KEY_SECRET
// })

// // placing order using COD (cash on delivery)
// const placeOrder = async (req, res) => {
//   try {
//     const userId = req.user._id;
//     const { amount, address } = req.body;

//     // ✅ 1. Validate amount
//     if (!amount || amount <= 0) {
//       return res.status(400).json({
//         success: false,
//         message: "Invalid order amount",
//       });
//     }

//     // 🔍 Fetch cart
//     const cart = await CollaboratorCart.findOne({ userId });

//     // ✅ 2. Validate cart
//     if (!cart || !cart.cartData || Object.keys(cart.cartData).length === 0) {
//       return res.status(400).json({
//         success: false,
//         message: "Cart is empty",
//       });
//     }

//     const fixedItems = [];

//     for (const productId of Object.keys(cart.cartData)) {

//       // 🚫 Skip invalid ObjectId like "Tshirt-101"
//       if (!mongoose.Types.ObjectId.isValid(productId)) {
//         console.log("Skipping invalid cart key:", productId);
//         continue;
//       }

//       const product = await productModel.findById(productId);
//       if (!product) continue;

//       const sizeMap = cart.cartData[productId];

//       for (const size of Object.keys(sizeMap)) {
//         fixedItems.push({
//           productId: product._id,
//           name: product.name,
//           price: product.price,
//           quantity: sizeMap[size],
//           size,
//           image: product.image,
//           status: "OrderPlaced",
//         });
//       }
//     }

//     // ✅ 3. Final validation
//     if (fixedItems.length === 0) {
//       return res.status(400).json({
//         success: false,
//         message: "No valid items found in cart",
//       });
//     }

//     // ✅ 4. SAVE ORDER (IMPORTANT FIX)
//     const newOrder = new collaboratorOrderModel({
//       userId,
//       items: fixedItems,
//       amount,
//       address,
//       paymentMethod: "COD",
//       payment: false,
//       date: Date.now(),
//     });

//     await newOrder.save();

//     // 🧹 Clear cart
//     cart.cartData = {};
//     await cart.save();

//     return res.json({
//       success: true,
//       message: "COD order placed successfully",
//       orderId: newOrder._id, 
//     });

//   } catch (error) {
//     console.error("🔥 Place order error:", error);
//     return res.status(500).json({
//       success: false,
//       message: "Order placement failed",
//     });
//   }
// };
// // placing order using stripe 
// const placeOrderStripe = async (req,res)=>{
// };

// // placing order using razorpay
// const placeOrderRazorpay = async (req, res) => {
//   try {
//     const userId = req.user._id;
//     const { amount, address } = req.body;

//     const cart = await CollaboratorCart.findOne({ userId });
//     if (!cart || !cart.cartData) {
//       return res.status(400).json({ success: false, message: "Cart empty" });
//     }

//     const fixedItems = [];

//     for (const parentId of Object.keys(cart.cartData)) {
//       const product = await collaboratorOrderModel.findOne({
//         $or: [
//           { parentId },
//           { productCode: parentId },
//           { _id: mongoose.Types.ObjectId.isValid(parentId) ? parentId : null },
//         ],
//       });

//       if (!product) continue;

//       for (const size of Object.keys(cart.cartData[parentId])) {
//         fixedItems.push({
//           productId: product._id,
//           name: product.name,
//           price: product.price,
//           quantity: cart.cartData[parentId][size],
//           size,
//           image: product.image,
//           status: "OrderPlaced",
//         });
//       }
//     }

//     const newOrder = new collaboratorOrderModel({
//       userId,
//       items: fixedItems,
//       amount,
//       address,
//       paymentMethod: "Razorpay",
//       payment: false,
//       date: Date.now(),
//     });

//     await newOrder.save();

//     const razorpayOrder = await razorpayInstance.orders.create({
//       amount: amount * 100,
//       currency: "INR",
//       receipt: newOrder._id.toString(),
//     });

//     res.json({
//       success: true,
//       order: razorpayOrder,
//       mongoOrderId: newOrder._id,
//     });

//   } catch (error) {
//     console.error("Razorpay Order Error:", error);
//     res.status(500).json({ success: false, message: error.message });
//   }
// };

// const generateOrderTable = (items) => {
//   return `
//     <table border="1" cellpadding="8" cellspacing="0" width="100%">
//       <thead>
//         <tr>
//           <th align="left">Product</th>
//           <th align="center">Qty</th>
//           <th align="right">Price</th>
//           <th align="right">Total</th>
//         </tr>
//       </thead>
//       <tbody>
//         ${items.map(item => `
//           <tr>
//             <td>${item.name}</td>
//             <td align="center">${item.quantity}</td>
//             <td align="right">₹${item.price}</td>
//             <td align="right">₹${item.price * item.quantity}</td>
//           </tr>
//         `).join("")}
//       </tbody>
//     </table>
//   `;
// };

// const verifyRazorpay = async (req, res) => {
//   try {
//     const userId = req.user._id;

//     const {
//       razorpay_order_id,
//       razorpay_payment_id,
//       razorpay_signature,
//       orderId // your MongoDB order ID
//     } = req.body;

//     // 🔐 Generate signature
//     const body = razorpay_order_id + "|" + razorpay_payment_id;

//     const expectedSignature = crypto
//       .createHmac("sha256", process.env.RAZORPAY_KEY_SECRET)
//       .update(body.toString())
//       .digest("hex");

//     // ❌ Signature mismatch
//     if (expectedSignature !== razorpay_signature) {
//       return res.status(400).json({
//         success: false,
//         message: "Payment verification failed"
//       });
//     }

//     // ✅ Mark order as paid
//     await collaboratorOrderModel.findByIdAndUpdate(orderId, {
//       payment: true
//     });

//     // ✅ Clear cart
//     await collaboratorOrderModel.findByIdAndUpdate(userId, {
//       cartData: {}
//     });

//     return res.json({
//       success: true,
//       message: "Payment verified successfully"
//     });

//   } catch (error) {
//     console.log("Verify Razorpay Error:", error);
//     res.status(500).json({
//       success: false,
//       message: error.message
//     });
//   }
// };

// // All orders data for admin panel
// const allOrders= async (req,res)=>{
//   try {
//     const orders = await collaboratorOrderModel.find({})
//     res.json({success:true,orders})
//   } catch (error) {
//     console.log(error)
//     res.json({success:false,message:error.message})
//   }
// }

// const userOrders = async (req, res) => {
//   try {
//     const orders = await collaboratorOrderModel
//       .find({ userId: req.user._id })   // ✅ user from JWT
//       .sort({ createdAt: -1 });         // ✅ works now

//     res.json({
//       success: true,
//       orders
//     });

//   } catch (error) {
//     console.log(error);
//     res.status(500).json({
//       success: false,
//       message: "Failed to fetch orders"
//     });
//   }
// };

// // GET SINGLE ORDER DETAILS
// const orderDetails = async (req, res) => {
//   try {
//     const { orderId } = req.params;

//     const order = await collaboratorOrderModel.findById(orderId);

//     if (!order) {
//       return res.json({ success: false, message: "Order not found" });
//     }

//     res.json({ success: true, order });

//   } catch (error) {
//     res.json({ success: false, message: error.message });
//   }
// };

// const updateStatus = async (req, res) => {
//   try {
//     const { orderId, itemId, status } = req.body;

//     const order = await collaboratorOrderModel.findById(orderId);
//     if (!order) {
//       return res.json({ success: false, message: "Order not found" });
//     }

//     const item = order.items.find(i => i._id.toString() === itemId);
//     if (!item) {
//       return res.json({ success: false, message: "Item not found" });
//     }

//     // ❌ ADMIN cannot touch user-cancelled item
//     if (item.status === "Cancelled" && item.cancelledBy === "USER") {
//       return res.json({
//         success: false,
//         message: "User cancelled this item. Admin cannot update it."
//       });
//     }

//     // ✅ Update status
//     await collaboratorOrderModel.updateOne(
//       { _id: orderId },
//       { $set: { "items.$[elem].status": status } },
//       { arrayFilters: [{ "elem._id": itemId }] }
//     );

//     item.status = status;
//     order.status = status;
//     await order.save();

//     res.json({ success: true, message: "Status Updated" });

//   } catch (error) {
//     res.json({ success: false, message: error.message });
//   }
// };

// const cancelOrder = async (req, res) => {
//   try {
//     const { orderId, itemId, size } = req.body;

//     const order = await collaboratorOrderModel.findById(orderId);
//     if (!order) {
//       return res.json({ success: false, message: "Order not found" });
//     }

//     const item = order.items.find(
//       i => i._id.toString() === itemId && i.size === size
//     );

//     if (!item) {
//       return res.json({ success: false, message: "Item not found in order" });
//     }

//     if (["Delivered", "Cancelled"].includes(item.status)) {
//       return res.json({
//         success: false,
//         message: `Cannot cancel ${item.status} item`
//       });
//     }

//     // ✅ Restock only if shipped
//     if (["Shipped", "OutForDelivery"].includes(item.status)) {
//       await collaboratorOrderModel.findByIdAndUpdate(item.productId, {
//         $inc: { availableQuantity: item.quantity }
//       });
//     }

//     // ✅ Cancel item
//     await collaboratorOrderModel.updateOne(
//       { _id: orderId },
//       { $set: { "items.$[elem].status": "Cancelled", "items.$[elem].cancelledBy": "USER" } },
//       { arrayFilters: [{ "elem._id": itemId, "elem.size": size }] }
//     );

//     res.json({
//       success: true,
//       message: "Item cancelled successfully"
//     });

//   } catch (error) {
//     console.log("Cancel Order Error:", error);
//     res.json({ success: false, message: "Internal Server Error" });
//   }
// };

// export const downloadInvoice = async (req, res) => {
//   const order = await collaboratorOrderModel.findById(req.params.orderId);

//   const doc = new PDFDocument();
//   res.setHeader("Content-Disposition", "attachment; filename=invoice.pdf");
//   doc.pipe(res);

//   doc.fontSize(18).text("DudeDice Invoice");
//   doc.text(`Order ID: ${order._id}`);
//   doc.text(`Total: ₹${order.amount}`);

//   order.items.forEach(i => {
//     doc.text(`${i.name} x${i.quantity} - ₹${i.price}`);
//   });

//   doc.end();
// };

// export {placeOrder,placeOrderStripe,placeOrderRazorpay,verifyRazorpay,allOrders,userOrders,orderDetails,updateStatus,cancelOrder}