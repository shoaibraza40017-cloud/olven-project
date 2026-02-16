import db from "../config/database.js";

export const createOrder = (order) => {
  const {
    userId,
    items,
    amount,
    address,
    status = "OrderPlaced",
    paymentMethod,
    payment = false,
    date
  } = order;

  const insertOrder = db.prepare(`
    INSERT INTO orders (
      user_id, amount, address, status,
      payment_method, payment, date
    )
    VALUES (?, ?, ?, ?, ?, ?, ?)
  `);

  const result = insertOrder.run(
    userId,
    amount,
    JSON.stringify(address),
    status,
    paymentMethod,
    payment ? 1 : 0,
    date
  );

  const orderId = result.lastInsertRowid;

  const insertItem = db.prepare(`
    INSERT INTO order_items (
      order_id, product_id, name,
      price, quantity, owner_type, owner_id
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

  return orderId;
};

export const getOrderById = (id) => {
  const order = db.prepare(`
    SELECT * FROM orders WHERE id = ?
  `).get(id);

  if (!order) return null;

  const items = db.prepare(`
    SELECT * FROM order_items WHERE order_id = ?
  `).all(id);

  return {
    ...order,
    address: JSON.parse(order.address),
    payment: Boolean(order.payment),
    items
  };
};

export const getOrdersByUser = (userId) => {
  const orders = db.prepare(`
    SELECT * FROM orders WHERE user_id = ?
    ORDER BY created_at DESC
  `).all(userId);

  return orders.map(order => ({
    ...order,
    address: JSON.parse(order.address),
    payment: Boolean(order.payment)
  }));
};

export const updateOrderStatus = (id, status) => {
  return db.prepare(`
    UPDATE orders SET status = ?
    WHERE id = ?
  `).run(status, id);
};
