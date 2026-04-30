import db from "../config/database.js";
import razorpay from "razorpay";
import { sendEmail } from "../utils/mailer.js";

const currency = "INR";

/* ===============================
   RAZORPAY INIT
================================ */
const razorpayInstance = new razorpay({
  key_id: process.env.RAZORPAY_KEY_ID,
  key_secret: process.env.RAZORPAY_KEY_SECRET,
});

/* ===============================
   PLACE ORDER (COD)
================================ */
const placeOrder = async (req, res) => {
  try {
    const { userId, items, amount, address } = req.body;

    const orderResult = db.prepare(`
      INSERT INTO orders (
        user_id, amount, address,
        payment_method, payment, date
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

    const insertItem = db.prepare(`
      INSERT INTO order_items (
        order_id, product_id, name,
        price, quantity, size, image,
        owner_type, owner_id, status
      )
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `);

    for (const item of items) {
      insertItem.run(
        orderId,
        item.productId,
        item.name,
        item.price,
        item.quantity,
        item.size,
        JSON.stringify(item.image || []),
        item.ownerType,
        item.ownerId,
        "OrderPlaced"
      );
    }

    db.prepare(`UPDATE users SET cart_data = '{}' WHERE id = ?`)
      .run(userId);

    res.json({ success: true, message: "Order placed successfully" });

  } catch (error) {
    console.error("Place Order Error:", error);
    res.json({ success: false, message: error.message });
  }
};

/* ===============================
   PLACE ORDER – RAZORPAY
================================ */
const placeOrderRazorpay = async (req, res) => {
  try {
    const { userId, items, amount, address } = req.body;

    const orderResult = db.prepare(`
      INSERT INTO orders (
        user_id, amount, address,
        payment_method, payment, date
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
        order_id, product_id, name,
        price, quantity, size, image,
        owner_type, owner_id, status
      )
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `);

    for (const item of items) {
      insertItem.run(
        orderId,
        item.productId,
        item.name,
        item.price,
        item.quantity,
        item.size,
        JSON.stringify(item.image || []),
        item.ownerType,
        item.ownerId,
        "OrderPlaced"
      );
    }

    const razorpayOrder = await razorpayInstance.orders.create({
      amount: amount * 100,
      currency,
      receipt: orderId.toString(),
    });

    res.json({ success: true, order: razorpayOrder });

  } catch (error) {
    console.error("Razorpay Order Error:", error);
    res.json({ success: false, message: error.message });
  }
};

/* ===============================
   VERIFY RAZORPAY PAYMENT
================================ */
const verifyRazorpay = async (req, res) => {
  try {
    const { razorpay_order_id, userId } = req.body;

    const orderInfo = await razorpayInstance.orders.fetch(razorpay_order_id);

    if (orderInfo.status !== "paid") {
      return res.json({ success: false, message: "Payment failed" });
    }

    db.prepare(`
      UPDATE orders SET payment = 1
      WHERE id = ?
    `).run(orderInfo.receipt);

    db.prepare(`UPDATE users SET cart_data = '{}' WHERE id = ?`)
      .run(userId);

    res.json({ success: true, message: "Payment successful" });

  } catch (error) {
    console.error("Verify Razorpay Error:", error);
    res.json({ success: false, message: error.message });
  }
};

/* ===============================
   USER ORDERS (MEESHO STYLE)
================================ */
const userOrders = async (req, res) => {
  try {
    const { userId } = req.body;

    // 1️⃣ get all orders of user
    const orders = db.prepare(`
      SELECT * FROM orders
      WHERE user_id = ?
      ORDER BY date DESC
    `).all(userId);

    // 2️⃣ attach items to each order
    const ordersWithItems = orders.map(order => {
      const items = db.prepare(`
        SELECT * FROM order_items
        WHERE order_id = ?
      `).all(order.id);

      return {
        ...order,
        address: JSON.parse(order.address),
        payment: Boolean(order.payment),
        items: items.map(item => ({
          ...item,
          image: JSON.parse(item.image || "[]")
        }))
      };
    });

    res.json({
      success: true,
      orders: ordersWithItems
    });

  } catch (error) {
    console.error("UserOrders Error:", error);
    res.json({ success: false, message: error.message });
  }
};

/* ===============================
   ADMIN – ALL ORDERS
================================ */
const allOrders = async (req, res) => {
  try {
    const orders = db.prepare(`
      SELECT * FROM orders
      ORDER BY created_at DESC
    `).all();

    res.json({ success: true, orders });
  } catch (error) {
    res.json({ success: false, message: error.message });
  }
};

/* ===============================
   ADMIN – UPDATE ORDER STATUS
================================ */
const updateStatus = async (req, res) => {
  try {
    const { orderId, status } = req.body;

    db.prepare(`
      UPDATE orders SET status = ?
      WHERE id = ?
    `).run(status, orderId);

    db.prepare(`
      UPDATE order_items SET status = ?
      WHERE order_id = ?
    `).run(status, orderId);

    res.json({ success: true, message: "Order status updated" });

  } catch (error) {
    console.error("Update Status Error:", error);
    res.json({ success: false, message: error.message });
  }
};

/* ===============================
   CANCEL ORDER ITEM (USER)
================================ */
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
    console.error("Cancel Order Error:", error);
    res.json({ success: false, message: "Internal Server Error" });
  }
};

const placeOrderStripe = async (req, res) => {
  res.json({ success: false, message: "Stripe not implemented yet" });
};

export {
  placeOrder,
  placeOrderStripe,
  placeOrderRazorpay,
  verifyRazorpay,
  allOrders,
  userOrders,
  updateStatus,
  cancelOrder,
};
