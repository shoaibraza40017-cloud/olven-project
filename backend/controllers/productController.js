import { v2 as cloudinary } from "cloudinary";
import {
  createProduct,
  getAllProducts,
  getProductById,
  deleteProduct,
  updateProduct
} from "../models/productModel.js";

/* ===============================
   ADD PRODUCT (Admin + Collaborator)
================================ */
const addProduct = async (req, res) => {
  try {
    const {
      name, secondaryName, description, price, oldPrice, discount,
      category, subCategory, organicNonorganic,
      topwearCategory, bottomwearCategory,
      availableQuantity, accessories,
      accessoriesCategory, accessoriessubCategory,
      sizes, bestseller, color, status
    } = req.body;

    const isCollaborator = req.user?.role === "collaborator";

    // ---------- Images ----------
    const imageFiles = [
      req.files.image1?.[0],
      req.files.image2?.[0],
      req.files.image3?.[0],
      req.files.image4?.[0]
    ].filter(Boolean);

    const imagesUrl = await Promise.all(
      imageFiles.map(f =>
        cloudinary.uploader.upload(f.path).then(r => r.secure_url)
      )
    );

    const sizeImageFiles = [
      req.files.sizeimage1?.[0],
      req.files.sizeimage2?.[0]
    ].filter(Boolean);

    const sizeImagesUrl = await Promise.all(
      sizeImageFiles.map(f =>
        cloudinary.uploader.upload(f.path).then(r => r.secure_url)
      )
    );

    const productData = {
      name,
      secondaryName,
      description,
      price: Number(price),
      oldPrice: Number(oldPrice),
      discount: Number(discount),
      category,
      subCategory,
      organicNonorganic,
      topwearCategory,
      bottomwearCategory,
      availableQuantity,
      accessories,
      accessoriesCategory,
      accessoriessubCategory,
      sizes: JSON.parse(sizes),
      bestseller: bestseller === "true",
      color,
      image: imagesUrl,
      viewsizeimage: sizeImagesUrl,
      status,
      date: Date.now(),

      // 🔥 Collaborator logic
      ownerType: isCollaborator ? "collaborator" : "admin",
      ownerId: req.user?.id || "ADMIN",
      isCollaboratorProduct: isCollaborator
    };

    createProduct(productData);

    res.json({ success: true, message: "Product Added" });

  } catch (error) {
    console.log(error);
    res.json({ success: false, message: error.message });
  }
};

/* ===============================
   LIST ALL PRODUCTS (Admin)
================================ */
const listProduct = async (req, res) => {
  try {
    const products = getAllProducts();
    res.json({ success: true, products });
  } catch (error) {
    res.json({ success: false, message: error.message });
  }
};

/* ===============================
   COLLABORATOR PRODUCTS
================================ */
const collaboratorProducts = async (req, res) => {
  try {
    const products = getAllProducts().filter(
      p => p.isCollaboratorProduct === true
    );
    res.json({ success: true, products });
  } catch (error) {
    res.json({ success: false, message: error.message });
  }
};

/* ===============================
   REMOVE PRODUCT
   ❌ Collaborator blocked
================================ */
const removeProduct = async (req, res) => {
  try {
    if (req.user.role === "collaborator") {
      return res.status(403).json({
        success: false,
        message: "Read-only access"
      });
    }

    deleteProduct(req.body.id);
    res.json({ success: true, message: "Product Removed" });

  } catch (error) {
    res.json({ success: false, message: error.message });
  }
};

/* ===============================
   SINGLE PRODUCT
================================ */
const singleProduct = async (req, res) => {
  try {
    const { productId } = req.body;
    const product = getProductById(productId);

    if (!product) {
      return res.json({ success: false, message: "Product not found" });
    }

    res.json({ success: true, product });

  } catch (error) {
    res.json({ success: false, message: error.message });
  }
};

/* ===============================
   EDIT PRODUCT
   ❌ Collaborator blocked
================================ */
/* ===============================
   EDIT PRODUCT
   ❌ Collaborator blocked
================================ */
const editProduct = async (req, res) => {
  try {
    if (req.user.role === "collaborator") {
      return res.status(403).json({
        success: false,
        message: "Read-only access"
      });
    }

    const { productId } = req.params;

    const existingProduct = getProductById(productId);
    if (!existingProduct) {
      return res.json({ success: false, message: "Product not found" });
    }

    const updateData = {
      ...existingProduct,
      ...req.body,
      sizes: req.body.sizes
        ? JSON.parse(req.body.sizes)
        : existingProduct.sizes,
      image: existingProduct.image,
      viewsizeimage: existingProduct.viewsizeimage,
      bestseller: req.body.bestseller === "true",
      date: Date.now()
    };

    updateProduct(productId, updateData);

    res.json({ success: true, message: "Update Successfully" });

  } catch (error) {
    console.log(error);
    res.json({ success: false, message: error.message });
  }
};

export {
  addProduct,
  listProduct,
  collaboratorProducts,
  removeProduct,
  singleProduct,
  editProduct
};
