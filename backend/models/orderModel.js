import mongoose from "mongoose";

const orderItemSchema = new mongoose.Schema(
  {
    productId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "product",
      required: true,
    },
    name: String,
    price: Number,
    quantity: {
      type: Number,
      required: true,
    },
    size: {
      type: String,
      required: true,
    },
    image: {
      type: [String],          // ✅ REQUIRED FIX
      required: true,
    },
    status: {
      type: String,
      enum: [
        "OrderPlaced",
        "Packing",
        "Shipped",
        "OutForDelivery",
        "Delivered",
        "Cancelled",
      ],
      default: "OrderPlaced",
    },
  },
  { _id: true } // ✅ ensures _id exists for every item
);

const orderSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "user",
    required: true,
  },
  items: {
    type: [orderItemSchema], // ✅ FIX
    required: true,
  },
  amount: {
    type: Number,
    required: true,
  },
  address: {
    type: Object,
    required: true,
  },
  paymentMethod: {
    type: String,
    required: true,
  },
  payment: {
    type: Boolean,
    default: false,
  },
  date: {
    type: Number,
    required: true,
  },

  cancelledBy: {
  type: String,
  enum: ["USER", "ADMIN"],
  default: null
}
},
  {
    timestamps: true, // ✅ CORRECT PLACE
  }
);

const orderModel =
  mongoose.models.order || mongoose.model("order", orderSchema);

export default orderModel;