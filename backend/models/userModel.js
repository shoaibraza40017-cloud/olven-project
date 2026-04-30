import db from "../config/database.js";

/**
 * CREATE USER
 */
export const createUser = ({ name, email, password, role = "user" }) => {
  return db.prepare(`
    INSERT INTO users (name, email, password, role)
    VALUES (?, ?, ?, ?)
  `).run(name, email, password, role);
};

/**
 * GET USER BY EMAIL
 */
export const getUserByEmail = (email) => {
  const row = db.prepare(`
    SELECT * FROM users WHERE email = ?
  `).get(email);

  return row ? formatUser(row) : null;
};

/**
 * GET USER BY ID
 */
export const getUserById = (id) => {
  const row = db.prepare(`
    SELECT * FROM users WHERE id = ?
  `).get(id);

  return row ? formatUser(row) : null;
};

/**
 * UPDATE CART
 */
export const updateUserCart = (id, cartData) => {
  return db.prepare(`
    UPDATE users SET cart_data = ?
    WHERE id = ?
  `).run(JSON.stringify(cartData), id);
};

/**
 * UPDATE WISHLIST
 */
export const updateUserWishlist = (id, wishlist) => {
  return db.prepare(`
    UPDATE users SET wishlist = ?
    WHERE id = ?
  `).run(JSON.stringify(wishlist), id);
};

/**
 * SET RESET PASSWORD TOKEN
 */
export const setResetPassword = (email, token, expires) => {
  return db.prepare(`
    UPDATE users
    SET reset_password_token = ?, reset_password_expires = ?
    WHERE email = ?
  `).run(token, expires, email);
};

/**
 * RESET PASSWORD
 */
export const resetPassword = (token, newPassword) => {
  return db.prepare(`
    UPDATE users
    SET password = ?, reset_password_token = NULL, reset_password_expires = NULL
    WHERE reset_password_token = ?
  `).run(newPassword, token);
};

/**
 * Helper: DB → API object
 */
const formatUser = (row) => ({
  ...row,
  cartData: JSON.parse(row.cart_data || "{}"),
  wishlist: JSON.parse(row.wishlist || "[]"),
});
