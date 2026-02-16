import db from "../config/database.js";

/**
 * CREATE PRODUCT
 */
export const createProduct = (product) => {
  const {
    name,
    secondaryName,
    description,
    price,
    oldPrice,
    discount,
    image,
    viewsizeimage,
    category,
    subCategory,
    organicNonorganic,
    topwearCategory,
    bottomwearCategory,
    availableQuantity,
    accessories,
    accessoriesCategory,
    accessoriessubCategory,
    sizes,
    bestseller = false,
    color,
    status = "",
    date,
    ownerType = "admin",
    ownerId = null,
    isCollaboratorProduct = false,
  } = product;

  return db.prepare(`
    INSERT INTO products (
      name, secondary_name, description,
      price, old_price, discount,
      image, viewsizeimage,
      category, sub_category,
      organic_nonorganic, topwear_category, bottomwear_category,
      available_quantity,
      accessories, accessories_category, accessories_sub_category,
      sizes,
      bestseller, color,
      status, date,
      owner_type, owner_id, is_collaborator_product
    )
    VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?)
  `).run(
    name,
    secondaryName,
    description,
    price,
    oldPrice,
    discount,
    JSON.stringify(image),
    JSON.stringify(viewsizeimage),
    category,
    subCategory,
    organicNonorganic,
    topwearCategory,
    bottomwearCategory,
    availableQuantity,
    accessories,
    accessoriesCategory,
    accessoriessubCategory,
    JSON.stringify(sizes),
    bestseller ? 1 : 0,
    color,
    status,
    date,
    ownerType,
    ownerId,
    isCollaboratorProduct ? 1 : 0
  );
};

/**
 * GET ALL PRODUCTS
 */
export const getAllProducts = () => {
  const rows = db.prepare(`
    SELECT * FROM products
    ORDER BY created_at DESC
  `).all();

  return rows.map(formatProduct);
};

/**
 * GET PRODUCT BY ID
 */
export const getProductById = (id) => {
  const row = db.prepare(`
    SELECT * FROM products WHERE id = ?
  `).get(id);

  return row ? formatProduct(row) : null;
};

/**
 * DELETE PRODUCT
 */
export const deleteProduct = (id) => {
  return db.prepare(`
    DELETE FROM products WHERE id = ?
  `).run(id);
};

/**
 * UPDATE STOCK
 */
export const updateProductQuantity = (id, qty) => {
  return db.prepare(`
    UPDATE products
    SET available_quantity = ?
    WHERE id = ?
  `).run(qty, id);
};

/**
 * ✅ UPDATE PRODUCT (NEW – SAFE SQLITE UPDATE)
 */
export const updateProduct = (productId, data) => {
  const {
    name,
    secondaryName,
    description,
    price,
    oldPrice,
    discount,
    image,
    viewsizeimage,
    category,
    subCategory,
    organicNonorganic,
    topwearCategory,
    bottomwearCategory,
    availableQuantity,
    accessories,
    accessoriesCategory,
    accessoriessubCategory,
    sizes,
    bestseller = false,
    color,
    status = "",
    date,
  } = data;

  return db.prepare(`
    UPDATE products SET
      name = ?,
      secondary_name = ?,
      description = ?,
      price = ?,
      old_price = ?,
      discount = ?,
      image = ?,
      viewsizeimage = ?,
      category = ?,
      sub_category = ?,
      organic_nonorganic = ?,
      topwear_category = ?,
      bottomwear_category = ?,
      available_quantity = ?,
      accessories = ?,
      accessories_category = ?,
      accessories_sub_category = ?,
      sizes = ?,
      bestseller = ?,
      color = ?,
      status = ?,
      date = ?
    WHERE id = ?
  `).run(
    name,
    secondaryName,
    description,
    price,
    oldPrice,
    discount,
    JSON.stringify(image),
    JSON.stringify(viewsizeimage),
    category,
    subCategory,
    organicNonorganic,
    topwearCategory,
    bottomwearCategory,
    availableQuantity,
    accessories,
    accessoriesCategory,
    accessoriessubCategory,
    JSON.stringify(sizes),
    bestseller ? 1 : 0,
    color,
    status,
    date,
    productId
  );
};

/**
 * Helper to convert DB row → API object
 */
const formatProduct = (row) => ({
  ...row,
  image: JSON.parse(row.image),
  viewsizeimage: JSON.parse(row.viewsizeimage),
  sizes: JSON.parse(row.sizes),
  bestseller: Boolean(row.bestseller),
  isCollaboratorProduct: Boolean(row.is_collaborator_product),
});
