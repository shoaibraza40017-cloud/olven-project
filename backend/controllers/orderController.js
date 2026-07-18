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

// export const placeOrder = async (req, res) => {

//   try {

//     const userId = req.user._id;
//     const { items, amount, address, orderFrom } = req.body;

//     const fixedItems = [];
//     let hasAccessoriesProduct = false;

//     for (const item of items) {

//       const product = await productModel.findById(item._id);

//       if (!product) continue;

//       // ==========================
//       // Stock Check
//       // ==========================
//       if (product.availableQuantity < item.quantity) {
//         return res.json({
//           success: false,
//           message: `${product.name} is out of stock`
//         });
//       }

//       // ==========================
//       // Reduce Stock
//       // ==========================
//       await productModel.findByIdAndUpdate(
//         item._id,
//         {
//           $inc: {
//             availableQuantity: -item.quantity
//           }
//         }
//       );

//       if (product.accessories === "Accessories") {
//         hasAccessoriesProduct = true;
//       }

//       fixedItems.push({
//         productId: product._id,
//         name: product.name,
//         price: product.price,
//         quantity: item.quantity,
//         size: item.size || "",
//         image: product.image,
//         category: product.category,
//         subCategory: product.subCategory,
//         accessories: product.accessories,
//         status: "OrderPlaced",
//         cancelledBy: null
//       });

//     }

//     const newOrder = new orderModel({
//       userId,
//       items: fixedItems,
//       amount,
//       address,
//       paymentMethod: "COD",
//       payment: false,
//       orderFrom,
//       date: Date.now()
//     });

//     await newOrder.save();

//     // ==========================
//     // Clear Redis Cache
//     // ==========================
//     await redisClient.del("products:list");

//     for (const item of fixedItems) {
//       await redisClient.del(`product:${item.productId}`);
//     }

//     const user = await userModel.findById(userId);

//     let internalEmails = [process.env.ADMIN_EMAIL];

//     if (hasAccessoriesProduct && process.env.PARTNER_EMAIL) {
//       internalEmails.push(process.env.PARTNER_EMAIL);
//     }

//     try {

//       await sendOrderEmails({
//         order: newOrder,
//         user,
//         adminEmails: internalEmails,
//         trackUrl: `${process.env.FRONTEND_URL}/orders`
//       });

//       console.log("✅ Order emails sent successfully");

//     } catch (emailError) {

//       console.log("Email Service Error:", emailError.message);

//     }

//     await userModel.findByIdAndUpdate(userId, {
//       cartData: {}
//     });

//     return res.json({
//       success: true,
//       message: "Order placed successfully"
//     });

//   } catch (error) {

//     console.log("Place Order Error:", error);

//     return res.status(500).json({
//       success: false,
//       message: error.message || "Something went wrong while placing the order."
//     });

//   }

// };

// export const placeOrder = async (req, res) => {

//   try {

//     const userId = req.user._id;
//     const { items, amount, address, orderFrom } = req.body;

//     const fixedItems = [];
//     let hasAccessoriesProduct = false;

//     for (const item of items) {

//       const product = await productModel.findById(item._id);

//       if (!product) continue;

//       if (product.accessories === "Accessories") {
//         hasAccessoriesProduct = true;
//       }

//       fixedItems.push({
//         productId: product._id,
//         name: product.name,
//         price: product.price,
//         quantity: item.quantity,
//         size: item.size || "",
//         image: product.image,

//         category: product.category,
//         subCategory: product.subCategory,
//         accessories: product.accessories,   // ⭐ important

//         status: "OrderPlaced",
//         cancelledBy: null
//       });

//     }

//     const newOrder = new orderModel({
//       userId,
//       items: fixedItems,
//       amount,
//       address,
//       paymentMethod: "COD",
//       payment: false,
//       orderFrom,
//       date: Date.now()
//     });

//     await newOrder.save();

//     const user = await userModel.findById(userId);

//     const orderTable = generateOrderTable(fixedItems);

//     let internalEmails = [process.env.ADMIN_EMAIL];

//     if (hasAccessoriesProduct) {
//       internalEmails.push(process.env.PARTNER_EMAIL);
//     }

//     // ================= ADMIN + PARTNER EMAIL =================

//     try {
//   await sendEmail({
//     to: internalEmails,
//     subject: `🛒 New Order Received - ${newOrder._id}`,
//     html: `
//       <h2>New Order Received</h2>

//       <p><b>Order ID:</b> ${newOrder._id}</p>
//       <p><b>Payment:</b> COD</p>
//       <p><b>Total:</b> ₹${amount}</p>

//       <h3>Customer Details</h3>

//       <p>
//       ${user.firstName} ${user.lastName}<br/>
//       ${user.email}<br/>
//       ${address.phone}
//       </p>

//       <h3>Shipping Address</h3>

//       <p>
//       ${address.street}<br/>
//       ${address.city}, ${address.state}<br/>
//       ${address.country} - ${address.zipcode}
//       </p>

//       <h3>Order Items</h3>

//       ${orderTable}
//     `
//   });
// } catch (err) {
//   console.log("Admin Email Error:", err.message);
// }

//     await userModel.findByIdAndUpdate(userId,{cartData:{}});

//     return res.json({
//       success:true,
//       message:"Order placed successfully"
//     });

//   } catch (error) {

//     console.log(error);

//     res.json({
//       success:false,
//       message:error.message
//     });

//   }

// };

// export const placeOrder = async (req, res) => {

//   try {

//     const userId = req.user._id;
//     const { items, amount, address, orderFrom } = req.body;

//     const fixedItems = [];
//     let hasAccessoriesProduct = false;

//     for (const item of items) {

//       const product = await productModel.findById(item._id);

//       if (!product) continue;

//       if (product.accessories === "Accessories") {
//         hasAccessoriesProduct = true;
//       }

//       fixedItems.push({
//         productId: product._id,
//         name: product.name,
//         price: product.price,
//         quantity: item.quantity,
//         size: item.size || "",
//         image: product.image,
//         category: product.category,
//         subCategory: product.subCategory,
//         accessories: product.accessories,
//         status: "OrderPlaced",
//         cancelledBy: null
//       });

//     }

//     const newOrder = new orderModel({
//       userId,
//       items: fixedItems,
//       amount,
//       address,
//       paymentMethod: "COD",
//       payment: false,
//       orderFrom,
//       date: Date.now()
//     });

//     await newOrder.save();

//     const user = await userModel.findById(userId);

//     let internalEmails = [process.env.ADMIN_EMAIL];

//     if (hasAccessoriesProduct && process.env.PARTNER_EMAIL) {
//       internalEmails.push(process.env.PARTNER_EMAIL);
//     }

//     try {

//       await sendOrderEmails({
//         order: newOrder,
//         user,
//         adminEmails: internalEmails,
//         trackUrl: `${process.env.FRONTEND_URL}/orders`
//       });

//       console.log("✅ Order emails sent successfully");

//     } catch (emailError) {

//       console.log("Email Service Error:", emailError.message);

//     }
//         await userModel.findByIdAndUpdate(userId, {
//       cartData: {}
//     });

//     return res.json({
//       success: true,
//       message: "Order placed successfully"
//     });

//   } catch (error) {

//     console.log("Place Order Error:", error);

//     return res.status(500).json({
//       success: false,
//       message: error.message || "Something went wrong while placing the order."
//     });

//   }

// };


export const placeOrder = async (req, res) => {

  try {

    const userId = req.user._id;
    const { items, amount, address, orderFrom } = req.body;

    console.log("\n================ PLACE ORDER START ================");
    console.log("User ID:", userId);
    console.log("Items Received:", items);

    const fixedItems = [];
    let hasAccessoriesProduct = false;

    // ==========================
    // Validate Products & Update Stock
    // ==========================
    for (const item of items) {

      console.log("\n--------------------------------------");
      console.log("Processing Product:", item._id);

      const product = await productModel.findById(item._id);

      if (!product) {
        console.log("❌ Product Not Found:", item._id);
        continue;
      }

      console.log("Product Name:", product.name);
      console.log("Stock Before:", product.availableQuantity);
      console.log("Order Quantity:", item.quantity);

      if (product.availableQuantity < item.quantity) {

        console.log("❌ Out Of Stock");

        return res.json({
          success: false,
          message: `${product.name} is out of stock`
        });

      }

      const updatedProduct = await productModel.findByIdAndUpdate(
        item._id,
        {
          $inc: {
            availableQuantity: -item.quantity
          }
        },
        {
          new: true
        }
      );

      console.log("✅ Stock After:", updatedProduct.availableQuantity);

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
        category: product.category,
        subCategory: product.subCategory,
        accessories: product.accessories,
        status: "OrderPlaced",
        cancelledBy: null
      });

    }

    console.log("\nItems Saved In Order:");
    console.log(fixedItems);

    // ==========================
    // Save Order
    // ==========================
    const newOrder = new orderModel({
      userId,
      items: fixedItems,
      amount,
      address,
      paymentMethod: "COD",
      payment: false,
      orderFrom,
      date: Date.now()
    });

    await newOrder.save();

    console.log("✅ Order Saved");
    console.log("Order ID:", newOrder._id);

    // ==========================
    // Clear Redis Cache
    // ==========================
    await redisClient.del("products:list");

    for (const item of fixedItems) {

      await redisClient.del(`product:${item.productId}`);

    }

    console.log("✅ Redis Cache Cleared");

    // ==========================
    // Clear User Cart
    // ==========================
    await userModel.findByIdAndUpdate(
      userId,
      {
        cartData: {}
      }
    );

    console.log("✅ Cart Cleared");

    // ==========================
    // Send Response Immediately
    // ==========================
    res.json({
      success: true,
      message: "Order placed successfully"
    });

    console.log("✅ Response Sent");

    // ==========================
    // Background Email
    // ==========================
    setImmediate(async () => {

      try {

        console.log("\n========== EMAIL START ==========");

        const user = await userModel.findById(userId);

        let internalEmails = [
          process.env.ADMIN_EMAIL
        ];

        if (
          hasAccessoriesProduct &&
          process.env.PARTNER_EMAIL
        ) {
          internalEmails.push(
            process.env.PARTNER_EMAIL
          );
        }

        console.log("Emails:", internalEmails);

        await sendOrderEmails({
          order: newOrder,
          user,
          adminEmails: internalEmails,
          trackUrl: `${process.env.FRONTEND_URL}/orders`
        });

        console.log("✅ Emails Sent Successfully");

      } catch (error) {

        console.log("❌ Email Error");
        console.log(error);

      }

    });

    console.log("================ PLACE ORDER END ================\n");

  } catch (error) {

    console.log("\n❌ PLACE ORDER ERROR");
    console.log(error);

    return res.status(500).json({
      success: false,
      message: error.message || "Something went wrong while placing the order."
    });

  }

};

export const placeOrderRazorpay = async (req,res)=>{

  try{

    const { amount } = req.body;

    const options={
      amount: amount*100,
      currency:"INR",
      receipt:"receipt_"+Date.now()
    }

    const razorpayOrder = await razorpayInstance.orders.create(options);

    res.json({
      success:true,
      order:razorpayOrder
    })

  }catch(error){

    console.log(error)

    res.json({
      success:false,
      message:error.message
    })

  }

}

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
      return res.json({
        success: false,
        message: "Payment verification failed"
      });
    }

    const fixedItems = [];
    let hasAccessoriesProduct = false;

    for (const item of items) {

      const product = await productModel.findById(item._id);

      if (!product) continue;

      // ==========================
      // Stock Check
      // ==========================
      if (product.availableQuantity < item.quantity) {
        return res.json({
          success: false,
          message: `${product.name} is out of stock`
        });
      }

      // ==========================
      // Reduce Stock
      // ==========================
      await productModel.findByIdAndUpdate(
        item._id,
        {
          $inc: {
            availableQuantity: -item.quantity
          }
        }
      );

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
        category: product.category,
        subCategory: product.subCategory,
        accessories: product.accessories,
        status: "OrderPlaced",
        cancelledBy: null
      });

    }

    const newOrder = new orderModel({
      userId,
      items: fixedItems,
      amount,
      address,
      paymentMethod: "Razorpay",
      payment: true,
      orderFrom,
      date: Date.now()
    });

    await newOrder.save();

    // ==========================
    // Clear Redis Cache
    // ==========================
    await redisClient.del("products:list");

    for (const item of fixedItems) {
      await redisClient.del(`product:${item.productId}`);
    }

    const user = await userModel.findById(userId);

    const orderTable = generateOrderTable(fixedItems);

    let internalEmails = [process.env.ADMIN_EMAIL];

    if (hasAccessoriesProduct && process.env.PARTNER_EMAIL) {
      internalEmails.push(process.env.PARTNER_EMAIL);
    }

    // ================= ADMIN EMAIL =================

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
            ${address.phone}
          </p>

          <h3>Shipping Address</h3>

          <p>
            ${address.street}<br/>
            ${address.city}, ${address.state}<br/>
            ${address.country} - ${address.zipcode}
          </p>

          <h3>Order Items</h3>

          ${orderTable}
        `
      });

    } catch (err) {
      console.log("Payment Admin Email Error:", err.message);
    }

    // ================= USER EMAIL =================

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

    } catch (err) {
      console.log("User Email Error:", err.message);
    }

    await userModel.findByIdAndUpdate(userId, {
      cartData: {}
    });

    res.json({
      success: true,
      message: "Payment successful & order placed"
    });

  } catch (error) {

    console.log(error);

    res.json({
      success: false,
      message: error.message
    });

  }

};


// export const verifyRazorpay = async (req,res)=>{

//   try{

//     const userId = req.user._id;

//     const {
//       razorpay_order_id,
//       razorpay_payment_id,
//       razorpay_signature,
//       items,
//       amount,
//       address,
//       orderFrom
//     } = req.body;

//     const body = razorpay_order_id+"|"+razorpay_payment_id;

//     const expectedSignature = crypto
//     .createHmac("sha256",process.env.RAZORPAY_KEY_SECRET)
//     .update(body)
//     .digest("hex");

//     if(expectedSignature !== razorpay_signature){

//       return res.json({
//         success:false,
//         message:"Payment verification failed"
//       })

//     }

//     const fixedItems=[]
//     let hasAccessoriesProduct=false

//     for(const item of items){

//       const product = await productModel.findById(item._id);

//       if(!product) continue;

//       if(product.accessories === "Accessories"){
//         hasAccessoriesProduct=true
//       }

//       fixedItems.push({
//         productId: product._id,
//         name: product.name,
//         price: product.price,
//         quantity: item.quantity,
//         size: item.size || "",
//         image: product.image,

//         category: product.category,
//         subCategory: product.subCategory,
//         accessories: product.accessories,   // ⭐ important

//         status: "OrderPlaced",
//         cancelledBy: null
//       });

//     }

//     const newOrder = new orderModel({
//       userId,
//       items:fixedItems,
//       amount,
//       address,
//       paymentMethod:"Razorpay",
//       payment:true,
//       orderFrom,
//       date:Date.now()
//     })

//     await newOrder.save()

//     const user = await userModel.findById(userId);

//     const orderTable = generateOrderTable(fixedItems);

//     let internalEmails=[process.env.ADMIN_EMAIL];

//     if(hasAccessoriesProduct){
//       internalEmails.push(process.env.PARTNER_EMAIL);
//     }

//     // ================= ADMIN EMAIL =================

//    try {
//   await sendEmail({
//     to: internalEmails,
//     subject: `💳 New Paid Order - ${newOrder._id}`,
//     html: `
//       <h2>Payment Successful</h2>

//       <p><b>Order ID:</b> ${newOrder._id}</p>
//       <p><b>Total:</b> ₹${amount}</p>
//       <p><b>Payment:</b> Razorpay</p>

//       <h3>Customer Details</h3>

//       <p>
//       ${user.firstName} ${user.lastName}<br/>
//       ${user.email}<br/>
//       ${address.phone}
//       </p>

//       <h3>Shipping Address</h3>

//       <p>
//       ${address.street}<br/>
//       ${address.city}, ${address.state}<br/>
//       ${address.country} - ${address.zipcode}
//       </p>

//       <h3>Order Items</h3>

//       ${orderTable}
//     `
//   });
// } catch (err) {
//   console.log("Payment Admin Email Error:", err.message);
// }

//     // ================= USER EMAIL =================

//   try {
//   await sendEmail({
//     to: user.email,
//     subject: "✅ Payment Successful – DudeDice",
//     html: `
//       <h2>Hello ${user.firstName}</h2>

//       <p>Your payment has been received successfully.</p>

//       <p><b>Order ID:</b> ${newOrder._id}</p>

//       ${orderTable}

//       <p>🚚 Delivery in 7–10 working days</p>
//     `
//   });
// } catch (err) {
//   console.log("User Email Error:", err.message);
// }

//     await userModel.findByIdAndUpdate(userId,{cartData:{}})

//     res.json({
//       success:true,
//       message:"Payment successful & order placed"
//     })

//   }catch(error){

//     console.log(error)

//     res.json({
//       success:false,
//       message:error.message
//     })

//   }

// }

const allOrders = async (req, res) => {

  try {

    const orders = await orderModel.find({}).sort({ createdAt: -1 });

    const updatedOrders = [];

    for (const order of orders) {

      let orderType = "Arif Products";

      for (const item of order.items) {

        // new orders
        if (item.accessories === "Accessories") {
          orderType = "Avish Orders";
          break;
        }

        // old orders fallback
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

    res.json({
      success: true,
      orders: updatedOrders
    });

  } catch (error) {

    console.log(error);

    res.json({
      success: false,
      message: error.message
    });

  }

};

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
      return res.json({
        success: false,
        message: "Order not found"
      });
    }

    const item = order.items.find(
      i =>
        i._id.toString() === itemId &&
        i.size === size
    );

    if (!item) {
      return res.json({
        success: false,
        message: "Item not found in order"
      });
    }

    // ==========================
    // Validation
    // ==========================
    if (["Delivered", "Cancelled"].includes(item.status)) {
      return res.json({
        success: false,
        message: `Cannot cancel ${item.status} item`
      });
    }

    // ==========================
    // Restore Stock
    // ==========================
    await productModel.findByIdAndUpdate(
      item.productId,
      {
        $inc: {
          availableQuantity: item.quantity
        }
      }
    );

    // ==========================
    // Clear Redis Cache
    // ==========================
    await redisClient.del("products:list");
    await redisClient.del(`product:${item.productId}`);

    // ==========================
    // Cancel Item
    // ==========================
    await orderModel.updateOne(
      { _id: orderId },
      {
        $set: {
          "items.$[elem].status": "Cancelled",
          "items.$[elem].cancelledBy": "USER"
        }
      },
      {
        arrayFilters: [
          {
            "elem._id": itemId,
            "elem.size": size
          }
        ]
      }
    );

    // ==========================
    // Updated Order
    // ==========================
    const updatedOrder = await orderModel.findById(orderId);

    const cancelledItem = updatedOrder.items.find(
      i =>
        i._id.toString() === itemId &&
        i.size === size
    );

    const emailOrder = {
      ...updatedOrder.toObject(),
      items: [cancelledItem]
    };

    const cancelDate = new Date().toLocaleString("en-IN", {
      dateStyle: "medium",
      timeStyle: "short"
    });

    const refundStatus = updatedOrder.payment
      ? "Refund Initiated"
      : "No Refund Required";

    // ==========================
    // Send Response Immediately
    // ==========================
    res.json({
      success: true,
      message: "Item cancelled successfully"
    });

    // ==========================
    // Background Email
    // ==========================
    setImmediate(async () => {

      try {

        const user = await userModel.findById(updatedOrder.userId);

        await sendCancelOrderEmails({
          order: emailOrder,
          user,
          refundStatus,
          cancelDate,
          cancelledBy: "Customer"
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
      message: "Internal Server Error"
    });

  }

};

// const cancelOrder = async (req, res) => {
//   try {

//     const { orderId, itemId, size } = req.body;

//     const order = await orderModel.findById(orderId);

//     if (!order) {
//       return res.json({
//         success: false,
//         message: "Order not found"
//       });
//     }

//     const item = order.items.find(
//       i => i._id.toString() === itemId && i.size === size
//     );

//     if (!item) {
//       return res.json({
//         success: false,
//         message: "Item not found in order"
//       });
//     }

//     if (["Delivered", "Cancelled"].includes(item.status)) {
//       return res.json({
//         success: false,
//         message: `Cannot cancel ${item.status} item`
//       });
//     }

//     // ==========================
//     // Restock Product
//     // ==========================
//     if (["Shipped", "OutForDelivery"].includes(item.status)) {

//       await productModel.findByIdAndUpdate(
//         item.productId,
//         {
//           $inc: {
//             availableQuantity: item.quantity
//           }
//         }
//       );

//       // ==========================
//       // Clear Redis Cache
//       // ==========================
//       await redisClient.del("products:list");
//       await redisClient.del(`product:${item.productId}`);
//     }

//     // ==========================
//     // Cancel Item
//     // ==========================
//     await orderModel.updateOne(
//       { _id: orderId },
//       {
//         $set: {
//           "items.$[elem].status": "Cancelled"
//         }
//       },
//       {
//         arrayFilters: [
//           {
//             "elem._id": itemId,
//             "elem.size": size
//           }
//         ]
//       }
//     );

//     res.json({
//       success: true,
//       message: "Item cancelled successfully"
//     });

//   } catch (error) {

//     console.log("Cancel Order Error:", error);

//     res.json({
//       success: false,
//       message: "Internal Server Error"
//     });

//   }
// };

// const cancelOrder = async (req, res) => {
//   try {
//     const { orderId, itemId, size } = req.body;

//     const order = await orderModel.findById(orderId);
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
//       await productModel.findByIdAndUpdate(item.productId, {
//         $inc: { availableQuantity: item.quantity }
//       });
//     }

//     // ✅ Cancel item
//     await orderModel.updateOne(
//       { _id: orderId },
//       { $set: { "items.$[elem].status": "Cancelled" } },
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

const placeOrderStripe = async (req,res)=>{
};

const dashboardStats = async (req, res) => {

  try {

    const totalOrders = await orderModel.countDocuments();
    const totalProducts = await productModel.countDocuments();
    const totalUsers = await userModel.countDocuments();

    const orders = await orderModel.find({});

    let totalRevenue = 0;
    let arifRevenue = 0;
    let avishRevenue = 0;

    let paymentMethods = {
      COD: 0,
      Razorpay: 0
    };

    let statusStats = {
      OrderPlaced: 0,
      Packing: 0,
      Shipped: 0,
      OutForDelivery: 0,
      Delivered: 0,
      Cancelled: 0
    };

    let arifOrders = 0;
    let avishOrders = 0;

    for (const order of orders) {

      totalRevenue += order.amount;

      // payment methods
      if (order.paymentMethod === "COD") paymentMethods.COD++;
      if (order.paymentMethod === "Razorpay") paymentMethods.Razorpay++;

      for (const item of order.items) {

        // order type
        if (item.accessories === "Accessories") {
          avishRevenue += item.price * item.quantity;
          avishOrders++;
        } else {
          arifRevenue += item.price * item.quantity;
          arifOrders++;
        }

        // order status
        if (statusStats[item.status] !== undefined) {
          statusStats[item.status]++;
        }

      }

    }

    const recentOrders = await orderModel
      .find({})
      .sort({ createdAt: -1 })
      .limit(5);

    res.json({
      success: true,

      stats: {
        totalOrders,
        totalProducts,
        totalUsers,
        totalRevenue
      },

      revenue: {
        arifRevenue,
        avishRevenue
      },

      ordersOverview: {
        arifOrders,
        avishOrders
      },

      paymentMethods,
      statusStats,
      recentOrders

    });

  } catch (error) {

    console.log(error);

    res.json({
      success: false,
      message: error.message
    });

  }

};

export {placeOrderStripe,allOrders,userOrders,orderDetails,updateStatus,cancelOrder,dashboardStats}