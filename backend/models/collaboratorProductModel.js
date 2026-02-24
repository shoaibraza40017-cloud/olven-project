import mongoose from "mongoose";

const collaboratorProductSchema = new mongoose.Schema({
  // 🔹 Basic Info
  name: { type: String, required: true },
  secondaryName: { type: String, required: true },
  description: { type: String, required: true },

  // 🔹 Pricing
  price: { type: Number, required: true },
  oldPrice: { type: Number, required: false },
  discount: { type: Number, required: false },

  // 🔹 Images
  image: { type: Array, required: true },
  viewsizeimage: { type: Array, required: true },

  // 🔹 Categories
  category: { type: String, required: false },
  subCategory: { type: String, required: false },
  organicNonorganic: { type: String, required: false },
  topwearCategory: { type: String, required: false },
  bottomwearCategory: { type: String, required: false },

  // 🔹 Stock
  availableQuantity: { type: Number, required: true },

  // 🔹 Accessories
  accessories: { type: String, required: true },
  accessoriesCategory: { type: String, required: false },
  accessoriessubCategory: { type: String, required: false },

  // 🔹 Variants
  sizes: { type: Array, required: true },
  color: { type: String, required: false },

  // 🔹 Flags
  bestseller: { type: Boolean },

  // 🔹 🔥 Collaborator Linking (NEW)
  collaboratorId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "collaborator",
    required: true,
  },

  // 🔹 Meta
  date: { type: Number, required: true },
  status: { type: String, required: false, default: "active" },
});

const collaboratorProductModel =
  mongoose.models.collaboratorProduct ||
  mongoose.model("collaboratorProduct", collaboratorProductSchema);

export default collaboratorProductModel;