// import mongoose from "mongoose";

// const productSchema = new mongoose.Schema({
//   name: { type: String, required: true },
//   secondaryName: { type: String, required: true },

//   // 🔥 VARIANT GROUP KEY (MOST IMPORTANT)
//   parentId: { type: String, required: true },

//   description: { type: String, required: true },
//   price: { type: Number, required: true },
//   oldPrice: { type: Number },
//   discount: { type: Number },

//   image: { type: Array, required: true },
//   viewsizeimage: { type: Array, required: true },

//   category: { type: String },
//   subCategory: { type: String },
//   organicNonorganic: { type: String },
//   topwearCategory: { type: String },
//   bottomwearCategory: { type: String },

//   availableQuantity: { type: Number, required: true },

//   accessories: { type: String, required: true },
//   accessoriesCategory: { type: String },
//   accessoriessubCategory: { type: String },

//   sizes: { type: Array, required: true },

//   productCode: {
//   type: String,
//   unique: true,
// },

//   bestseller: { type: Boolean },

//   // 🔥 VARIANT ATTRIBUTE
//   color: { type: String, required: true },

//   date: { type: Number, required: true },
//   status: { type: String, default: "" },
// });

// const collaboratorProductModel =
//   mongoose.models.collaboratorProduct ||
//   mongoose.model("collaboratorProduct", productSchema);

// export default collaboratorProductModel;