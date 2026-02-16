import db from "../config/database.js";
import razorpay from "razorpay";
import { sendEmail } from "../utils/mailer.js";

// global declaration
const currency = "inr";
const deliveryCharge = 10;

// gateway initialization
const razorpayInstance = new razorpay({
  key_id: process.env.RAZORPAY_KEY_ID,
  key_secret: process.env.RAZORPAY_KEY_SECRET,
});

/**
 * PLACE ORDER (COD)
 */
const placeOrder = async (req, res) => {
  try {
    const { userId, items, amount, address } = req.body;

    // insert order
    const orderResult = db.prepare(`
      INSERT INTO orders (
        user_id, amount, address, payment_method,
        payment, date
      )
      VALUES (?, ?, ?, ?, ?, ?)
    `).run(
      userId,
      amount,
      JSON.stringify(address),
      "COD",
      0,
      Date.now()
    );

    const orderId = orderResult.lastInsertRowid;

    // insert order items
    const insertItem = db.prepare(`
      INSERT INTO order_items (
        order_id, product_id, name, price,
        quantity, owner_type, owner_id
      )
      VALUES (?, ?, ?, ?, ?, ?, ?)
    `);

    for (const item of items) {
      insertItem.run(
        orderId,
        item.productId,
        item.name,
        item.price,
        item.quantity,
        item.ownerType,
        item.ownerId
      );
    }

    // email notification
    try {
      await sendEmail({
        to: process.env.SMTP_USER,
        subject: "Test Email from DudeDice",
        html: `<h1>Hello!</h1><p>New order has been placed.</p>`,
      });
      console.log("Test email sent successfully ✅");
    } catch (err) {
      console.error("Error sending email ❌:", err);
    }

    // clear cart
    db.prepare(`
      UPDATE users SET cart_data = '{}'
      WHERE id = ?
    `).run(userId);

    res.json({ success: true, message: "Order Placed" });

  } catch (error) {
    console.log(error);
    res.json({ success: false, message: error.message });
  }
};

/**
 * PLACE ORDER – RAZORPAY
 */
const placeOrderRazorpay = async (req, res) => {
  try {
    const { userId, items, amount, address } = req.body;

    const orderResult = db.prepare(`
      INSERT INTO orders (
        user_id, amount, address, payment_method,
        payment, date
      )
      VALUES (?, ?, ?, ?, ?, ?)
    `).run(
      userId,
      amount,
      JSON.stringify(address),
      "Razorpay",
      0,
      Date.now()
    );

    const orderId = orderResult.lastInsertRowid;

    const insertItem = db.prepare(`
      INSERT INTO order_items (
        order_id, product_id, name, price,
        quantity, owner_type, owner_id
      )
      VALUES (?, ?, ?, ?, ?, ?, ?)
    `);

    for (const item of items) {
      insertItem.run(
        orderId,
        item.productId,
        item.name,
        item.price,
        item.quantity,
        item.ownerType,
        item.ownerId
      );
    }

    const options = {
      amount: amount * 100,
      currency: currency.toUpperCase(),
      receipt: orderId.toString(),
    };

    razorpayInstance.orders.create(options, (error, order) => {
      if (error) {
        console.log(error);
        return res.json({ success: false, message: error });
      }
      res.json({ success: true, order });
    });

  } catch (error) {
    console.log(error);
    res.json({ success: false, message: error.message });
  }
};

/**
 * VERIFY RAZORPAY PAYMENT
 */
const verifyRazorpay = async (req, res) => {
  try {
    const { userId, razorpay_order_id } = req.body;

    const orderInfo = await razorpayInstance.orders.fetch(razorpay_order_id);

    if (orderInfo.status === "paid") {
      db.prepare(`
        UPDATE orders SET payment = 1
        WHERE id = ?
      `).run(orderInfo.receipt);

      db.prepare(`
        UPDATE users SET cart_data = '{}'
        WHERE id = ?
      `).run(userId);

      res.json({ success: true, message: "Payment Successful" });
    } else {
      res.json({ success: false, message: "Payment Failed" });
    }

  } catch (error) {
    console.log(error);
    res.json({ success: false, message: error.message });
  }
};

/**
 * ALL ORDERS (ADMIN)
 */
const allOrders = async (req, res) => {
  try {
    const orders = db.prepare(`
      SELECT * FROM orders
      ORDER BY created_at DESC
    `).all();

    res.json({ success: true, orders });
  } catch (error) {
    console.log(error);
    res.json({ success: false, message: error.message });
  }
};

/**
 * USER ORDERS
 */
const userOrders = async (req, res) => {
  try {
    const { userId } = req.body;

    const orders = db.prepare(`
      SELECT * FROM orders WHERE user_id = ?
    `).all(userId);

    res.json({ success: true, orders });
  } catch (error) {
    console.log(error);
    res.json({ success: false, message: error.message });
  }
};

/**
 * ORDER DETAILS
 */
const orderDetails = async (req, res) => {
  try {
    const { userId } = req.params;

    const orders = db.prepare(`
      SELECT * FROM orders WHERE user_id = ?
    `).all(userId);

    res.json({ success: true, response: orders });
  } catch (error) {
    console.log(error);
    res.json({ success: false, message: error.message });
  }
};

/**
 * UPDATE ORDER STATUS
 */
const updateStatus = async (req, res) => {
  try {
    const { orderId, status, userId } = req.body;

    db.prepare(`
      UPDATE orders SET status = ?
      WHERE id = ? AND user_id = ?
    `).run(status, orderId, userId);

    const user = db.prepare(`
      SELECT email, name FROM users WHERE id = ?
    `).get(userId);

    if (user) {
      try {
        await sendEmail({
          to: user.email,
          subject: "DudeDice - Order Status Update",
          html: `<h1>Hello ${user.name || ""}!</h1>
          <p>Your order <b>${orderId}</b> status is now: <b>${status}</b>.</p>`,
        });
      } catch (err) {
        console.error("Email error ❌", err);
      }
    }

    res.json({ success: true, message: "Status Updated" });

  } catch (error) {
    console.log(error);
    res.json({ success: false, message: error.message });
  }
};

/**
 * CANCEL ORDER ITEM
 */
const cancelOrder = async (req, res) => {
  try {
    const { orderId, itemId } = req.body;

    db.prepare(`
      UPDATE order_items
      SET status = 'Cancelled'
      WHERE id = ? AND order_id = ?
    `).run(itemId, orderId);

    res.json({ success: true, message: "Item cancelled successfully" });

  } catch (error) {
    console.log("Cancel Order Error:", error);
    res.json({ success: false, message: "Internal Server Error" });
  }
};

export {
  placeOrder,
  placeOrderStripe,
  placeOrderRazorpay,
  verifyRazorpay,
  allOrders,
  userOrders,
  orderDetails,
  updateStatus,
  cancelOrder,
};
