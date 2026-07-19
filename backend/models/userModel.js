import mongoose from "mongoose";

const addressSchema = new mongoose.Schema(
  {
    fullName: {
      type: String,
      required: true,
      trim: true,
    },

    mobile: {
      type: String,
      required: true,
      trim: true,
    },

    alternateMobile: {
      type: String,
      default: "",
      trim: true,
    },

    addressLine1: {
      type: String,
      required: true,
      trim: true,
    },

    addressLine2: {
      type: String,
      default: "",
      trim: true,
    },

    landmark: {
      type: String,
      default: "",
      trim: true,
    },

    city: {
      type: String,
      required: true,
      trim: true,
    },

    state: {
      type: String,
      required: true,
      trim: true,
    },

    pincode: {
      type: String,
      required: true,
      trim: true,
    },

    country: {
      type: String,
      default: "India",
      trim: true,
    },

    addressType: {
      type: String,
      enum: ["Home", "Work", "Other"],
      default: "Home",
    },

    isDefault: {
      type: Boolean,
      default: false,
    },

    // ✅ Delivery availability
    deliveryAvailable: {
      type: Boolean,
      default: true,
    },
  },
  {
    _id: true,
  }
);

const userSchema = new mongoose.Schema(
  {
    firstName: {
      type: String,
      default: "",
    },

    lastName: {
      type: String,
      default: "",
    },

    email: {
      type: String,
      unique: true,
      required: true,
    },

    phone: {
      type: String,
      default: "",
    },

    gender: {
      type: String,
      enum: ["Male", "Female", "Other"],
    },

    // Password Google users ke liye optional rahega
    password: {
      type: String,
      default: null,
    },

    isVerified: {
      type: Boolean,
      default: false,
    },

    otp: String,

    otpExpires: Date,

    resetPasswordToken: String,

    resetPasswordExpires: Date,

    // Google Login
    googleId: {
      type: String,
      default: null,
    },

    profileImage: {
      type: String,
      default: "",
    },

    loginProvider: {
      type: String,
      enum: ["email", "google"],
      default: "email",
    },

    cartData: {
      type: Object,
      default: {},
    },

    wishlist: {
      type: [String],
      default: [],
    },

    // ==========================
    // Addresses
    // ==========================

    addresses: {
      type: [addressSchema],
      default: [],
    },

    lastLogin: {
      type: Date,
      default: null,
    },

    accountStatus: {
      type: String,
      enum: ["Active", "Blocked"],
      default: "Active",
    },

    district: {
  type: String,
  default: "",
  trim: true,
},

postOffice: {
  type: String,
  default: "",
  trim: true,
},
  },
  {
    timestamps: true,
  }
);

export default mongoose.model("User", userSchema);




// import mongoose from "mongoose";

// const addressSchema = new mongoose.Schema(
//   {
//     fullName: {
//       type: String,
//       required: true,
//       trim: true,
//     },

//     mobile: {
//       type: String,
//       required: true,
//       trim: true,
//     },

//     alternateMobile: {
//       type: String,
//       default: "",
//       trim: true,
//     },

//     addressLine1: {
//       type: String,
//       required: true,
//       trim: true,
//     },

//     addressLine2: {
//       type: String,
//       default: "",
//       trim: true,
//     },

//     landmark: {
//       type: String,
//       default: "",
//       trim: true,
//     },

//     city: {
//       type: String,
//       required: true,
//       trim: true,
//     },

//     state: {
//       type: String,
//       required: true,
//       trim: true,
//     },

//     pincode: {
//       type: String,
//       required: true,
//       trim: true,
//     },

//     country: {
//       type: String,
//       default: "India",
//       trim: true,
//     },

//     addressType: {
//       type: String,
//       enum: ["Home", "Work", "Other"],
//       default: "Home",
//     },

//     isDefault: {
//       type: Boolean,
//       default: false,
//     },
//   },
//   {
//     _id: true,
//   }
// );

// const userSchema = new mongoose.Schema(
//   {
//     firstName: {
//       type: String,
//       default: "",
//     },

//     lastName: {
//       type: String,
//       default: "",
//     },

//     email: {
//       type: String,
//       unique: true,
//       required: true,
//     },

//     phone: {
//       type: String,
//       default: "",
//     },

//     gender: {
//       type: String,
//       enum: ["Male", "Female", "Other"],
//     },

//     // Password Google users ke liye optional rahega
//     password: {
//       type: String,
//       default: null,
//     },

//     isVerified: {
//       type: Boolean,
//       default: false,
//     },

//     otp: String,

//     otpExpires: Date,

//     resetPasswordToken: String,

//     resetPasswordExpires: Date,

//     // Google Login
//     googleId: {
//       type: String,
//       default: null,
//     },

//     profileImage: {
//       type: String,
//       default: "",
//     },

//     loginProvider: {
//       type: String,
//       enum: ["email", "google"],
//       default: "email",
//     },

//     cartData: {
//       type: Object,
//       default: {},
//     },

//     wishlist: {
//       type: [String],
//       default: [],
//     },

//     // ==========================
//     // NEW FEATURES
//     // ==========================

//     addresses: {
//       type: [addressSchema],
//       default: [],
//     },

//     lastLogin: {
//       type: Date,
//       default: null,
//     },

//     accountStatus: {
//       type: String,
//       enum: ["Active", "Blocked"],
//       default: "Active",
//     },
//   },
//   {
//     timestamps: true,
//   }
// );

// export default mongoose.model("User", userSchema);