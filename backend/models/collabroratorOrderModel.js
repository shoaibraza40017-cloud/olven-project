//import mongoose from "mongoose";

// /* ---------------------------------
//    Collaborator Order Item Schema
// ---------------------------------- */
// const collaboratorOrderItemSchema = new mongoose.Schema(
//   {
//     productId: {
//       type: mongoose.Schema.Types.ObjectId,
//       ref: "product",
//       required: true,
//     },
//     name: String,
//     price: Number,
//     quantity: {
//       type: Number,
//       required: true,
//     },
//     size: {
//       type: String,
//       required: true,
//     },
//     image: {
//       type: [String], // ✅ SAME AS ORDER
//       required: true,
//     },
//     status: {
//       type: String,
//       enum: [
//         "OrderPlaced",
//         "Packing",
//         "Shipped",
//         "OutForDelivery",
//         "Delivered",
//         "Cancelled",
//       ],
//       default: "OrderPlaced",
//     },
//   },
//   { _id: true } // ✅ SAME
// );

// /* ---------------------------------
//    Collaborator Order Schema
// ---------------------------------- */
// const collaboratorOrderSchema = new mongoose.Schema(
//   {
//     userId: {
//       type: mongoose.Schema.Types.ObjectId,
//       ref: "user", // or "collaborator" if you have separate model
//       required: true,
//     },
//     items: {
//       type: [collaboratorOrderItemSchema], // ✅ SAME
//       required: true,
//     },
//     amount: {
//       type: Number,
//       required: true,
//     },
//     address: {
//       type: Object,
//       required: true,
//     },
//     paymentMethod: {
//       type: String,
//       required: true,
//     },
//     payment: {
//       type: Boolean,
//       default: false,
//     },
//     date: {
//       type: Number,
//       required: true,
//     },
//     cancelledBy: {
//       type: String,
//       enum: ["COLLABORATOR", "ADMIN"],
//       default: null,
//     },
//   },
//   {
//     timestamps: true, // ✅ SAME PLACE
//   }
// );

// /* ---------------------------------
//    Model Export (IMPORTANT)
// ---------------------------------- */
// const collaboratorOrderModel =
//   mongoose.models.collaboratorOrder ||
//   mongoose.model("collaboratorOrder", collaboratorOrderSchema);

// export default collaboratorOrderModel;