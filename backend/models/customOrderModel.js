import mongoose from "mongoose";

const customOrderSchema = new mongoose.Schema(
  {
    userId: { type: mongoose.Schema.Types.ObjectId, ref: "user", required: true },
    customerName: { type: String, required: true },
    customerEmail: { type: String, required: true },
    productName: { type: String, required: true },
    basePrice: { type: Number, required: true },
    customizationFee: { type: Number, default: 200 },
    amount: { type: Number, required: true },
    color: { type: String, required: true },
    size: { type: String, required: true },
    designText: { type: String, default: "" },
    designImages: { type: [String], default: [] },
    placement: { type: String, default: "Front" },
    address: { type: Object, required: true },
    paymentMethod: { type: String, enum: ["Razorpay", "COD"], default: "Razorpay" },
    paymentId: { type: String, default: "" },
    razorpayOrderId: { type: String, default: "" },
    orderStatus: {
      type: String,
      enum: ["PAID", "PROCESSING", "SHIPPED", "DELIVERED", "CANCELLED"],
      default: "PAID",
    },
    shipyaari: {
      status: { type: String, default: "PENDING_BOOKING" },
      orderId: { type: String, default: "" },
      shipmentId: { type: String, default: "" },
      awb: { type: String, default: "" },
      courierName: { type: String, default: "" },
      trackingStatus: { type: String, default: "Pending" },
      trackingUrl: { type: String, default: "" },
      labelUrl: { type: String, default: "" },
      invoiceUrl: { type: String, default: "" },
      trackingData: { type: mongoose.Schema.Types.Mixed, default: {} },
      lastSyncedAt: { type: Date, default: null },
    },
    shipyaariPayload: { type: mongoose.Schema.Types.Mixed, default: {} },
  },
  { timestamps: true }
);

export default mongoose.models.customOrder || mongoose.model("customOrder", customOrderSchema);
