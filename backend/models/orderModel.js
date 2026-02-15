import mongoose from "mongoose";

const orderSchema = new mongoose.Schema({
  userId: { type: String, required: true },

  items: [
    {
      productId: { type: String },
      name: String,
      price: Number,
      quantity: Number,

      ownerType: {
        type: String,
        enum: ["admin", "collaborator"]
      },

      ownerId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "user"
      }
    }
  ],

  amount: { type: Number, required: true },
  address: { type: Object, required: true },

  status: {
    type: String,
    enum: [
      "OrderPlaced",
      "Packing",
      "Shipped",
      "OutForDelivery",
      "Delivered",
      "Cancelled"
    ],
    default: "OrderPlaced"
  },

  paymentMethod: { type: String, required: true },
  payment: { type: Boolean, default: false },

  date: { type: Number, required: true }
});

const orderModel =
  mongoose.models.order || mongoose.model("order", orderSchema);

export default orderModel;



// import mongoose from 'mongoose'

// const orderSchema = new mongoose.Schema({
//   userId:{type:String , required:true},
//   items:{type:Array , required:true},
//   amount:{type:Number , required:true},
//   address:{type:Object , required:true},
//    status: {
//     type: String,
//     enum: ['OrderPlaced', 'Packing', 'Shipped', 'OutForDelivery', 'Delivered', 'Cancelled'],
//     default: 'OrderPlaced'
//   },
//   paymentMethod:{type:String , required:true},
//   payment:{type:Boolean , required:true, default:false},
//   date:{type:Number, required:true}
// })

// const orderModel = mongoose.models.order || mongoose.model('order', orderSchema)

// export default orderModel