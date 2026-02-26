import mongoose from 'mongoose'

const collaboratorOrderSchema = new mongoose.Schema({
  userId:{type:String , required:true},
  items:{type:Array , required:true},
  amount:{type:Number , required:true},
  address:{type:Object , required:true},
   status: {
    type: String,
    enum: ['OrderPlaced', 'Packing', 'Shipped', 'OutForDelivery', 'Delivered', 'Cancelled'],
    default: 'OrderPlaced'
  },
  paymentMethod:{type:String , required:true},
  payment:{type:Boolean , required:true, default:false},
  date:{type:Number, required:true}
})

const orderModel = mongoose.models.order || mongoose.model('Collaborator Orders', collaboratorOrderSchema)

export default collaboratorOrderSchema