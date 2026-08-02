import mongoose from "mongoose";

const orderItemSchema = new mongoose.Schema(
  {
    productId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "product",
      required: true,
    },
    name: {
      type: String,
      required: true,
    },
    price: {
      type: Number,
      required: true,
    },
    quantity: {
      type: Number,
      required: true,
    },
    size: {
      type: String,
      required: true,
    },
    image: {
      type: [String],
      required: true,
    },
    status: {
      type: String,
      enum: [
        "OrderPlaced",
        "Packing",
        "Booked",
        "PickedUp",
        "InTransit",
        "OutForDelivery",
        "Delivered",
        "Cancelled",
        "RTO",
        "Returned",
      ],
      default: "OrderPlaced",
      required: true,
    },
  },
  {
    _id: true,
  }
);

const orderSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "user",
      required: true,
    },

    items: {
      type: [orderItemSchema],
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
      required: true,
      default: false,
    },

    // ✅ Customer Facing Status
    orderStatus: {
      type: String,
      enum: [
        "PLACED",
        "PROCESSING",
        "SHIPPED",
        "DELIVERED",
        "CANCELLED",
      ],
      default: "PLACED",
    },

    // ✅ Internal Shipyaari Status
    shipyaariStatus: {
      type: String,
      enum: [
        "DRAFT",
        "PENDING_BOOKING",
        "BOOKED",
        "PICKUP_REQUESTED",
        "PICKED_UP",
        "IN_TRANSIT",
        "OUT_FOR_DELIVERY",
        "DELIVERED",
        "CANCELLED",
      ],
      default: "DRAFT",
    },

    date: {
      type: Number,
      required: true,
    },

    cancelledBy: {
      type: String,
      enum: ["USER", "ADMIN"],
      default: null,
    },

    shipyaari: {
      orderId: {
        type: String,
        default: "",
      },

      shipmentId: {
        type: String,
        default: "",
      },

      awb: {
        type: String,
        default: "",
      },

      courierName: {
        type: String,
        default: "",
      },

      courierId: {
        type: String,
        default: "",
      },

      trackingStatus: {
        type: String,
        default: "Pending",
      },

      trackingRemark: {
        type: String,
        default: "",
      },

      trackingUrl: {
        type: String,
        default: "",
      },

      labelUrl: {
        type: String,
        default: "",
      },

      invoiceUrl: {
        type: String,
        default: "",
      },

      shipyaariInvoiceUrl: {
        type: String,
        default: "",
      },

      manifestUrl: {
        type: String,
        default: "",
      },

      pickupRequested: {
        type: Boolean,
        default: false,
      },

      pickupStatus: {
        type: String,
        default: "",
      },

      deliveredAt: {
        type: Date,
        default: null,
      },

      cancelledAt: {
        type: Date,
        default: null,
      },

      isSynced: {
        type: Boolean,
        default: false,
      },

      lastSyncedAt: {
        type: Date,
        default: null,
      },

      trackingData: {
        type: mongoose.Schema.Types.Mixed,
        default: {},
      },

      response: {
        type: mongoose.Schema.Types.Mixed,
        default: {},
      },
    },

    shipyaariPayload: {
      type: mongoose.Schema.Types.Mixed,
      default: {},
    },
  },
  {
    timestamps: true,
  }
);

const orderModel =
  mongoose.models.order || mongoose.model("order", orderSchema);

export default orderModel;