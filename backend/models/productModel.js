import mongoose from "mongoose";

const productSchema = new mongoose.Schema({
  name: { type: String, required: true },
  secondaryName: { type: String, required: true },
  description: { type: String, required: true },

  price: { type: Number, required: true },
  oldPrice: { type: Number },
  discount: { type: Number },

  image: { type: Array, required: true },
  viewsizeimage: { type: Array, required: true },

  category: { type: String },
  subCategory: { type: String },

  organicNonorganic: { type: String },

  topwearCategory: { type: String },
  bottomwearCategory: { type: String },

  availableQuantity: { type: Number, required: true },

  accessories: { type: String, required: true },
  accessoriesCategory: { type: String },
  accessoriessubCategory: { type: String },

  sizes: { type: Array, required: true },

  bestseller: { type: Boolean },
  color: { type: String },

  status: { type: String, default: "" },
  date: { type: Number, required: true },

  // 🔥 NEW FIELDS (COLLABORATOR LOGIC)
  ownerType: {
    type: String,
    enum: ["admin", "collaborator"],
    default: "admin"
  },

  ownerId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "user"
  },

  isCollaboratorProduct: {
    type: Boolean,
    default: false
  }
});

const productModel =
  mongoose.models.product || mongoose.model("product", productSchema);

export default productModel;


// import mongoose from "mongoose";

// const productSchema=new mongoose.Schema({
//   name:{type:String,required:true},
//   secondaryName:{type:String,required:true},
//   description:{type:String,required:true},
//   price:{type:Number,required:true},
//   oldPrice:{type:Number,required:false},
//   discount:{type:Number,required:false},
//   image:{type:Array,required:true},
//   viewsizeimage:{type:Array,required:true},
//   category:{type:String,required:false},
//   subCategory:{type:String,required:false},
//   organicNonorganic:{type:String,required:false},
//   topwearCategory:{type:String,required:false},
//   bottomwearCategory:{type:String,required:false},
//   availableQuantity:{type:Number,required:true},
//   accessories:{type:String,required:true},
//   accessoriesCategory: {type:String,required:false},
//   accessoriessubCategory: {type:String,required:false},
//   sizes:{type:Array,required:true},
//   bestseller:{type:Boolean},
//   color:{type:String,required:false},
//   date:{type:Number, required:true},
//   status:{type:String,required:false, default:""},
// })

// const productModel = mongoose.models.product ||  mongoose.model("product",productSchema)

// export default productModel