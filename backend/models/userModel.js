import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },

  role: {
    type: String,
    enum: ["admin", "collaborator", "user"],
    default: "user"
  },

  cartData: { type: Object, default: {} },
  wishlist: { type: [String], default: [] },

  resetPasswordToken: { type: String },
  resetPasswordExpires: { type: Date }
}, { minimize: false });

const userModel =
  mongoose.models.user || mongoose.model("user", userSchema);

export default userModel;




// import mongoose from "mongoose";

// const userSchema = mongoose.Schema({
//     name : {type:String, required:true},
//     email : {type:String, required:true, unique:true},
//     password : {type:String, required:true},
//     cartData : {type:Object, default:{}},
//     wishlist: { type: [String], default: [] },
//     resetPasswordToken: { type: String },
//     resetPasswordExpires: { type: Date }
// },{minimize:false})

// const userModel = mongoose.models.user || mongoose.model("user",userSchema)

// export default userModel
