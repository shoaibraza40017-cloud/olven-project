import mongoose from "mongoose";
import orderModel from "../models/orderModel.js";
import productModel from "../models/productModel.js";
import userModel from "../models/userModel.js";
import razorpay from 'razorpay'


// global declaration
const currency ='inr'
const deliveryCharge=10

// gateway initilaztion
const razorpayInstance = new razorpay({
  key_id : process.env.RAZORPAY_KEY_ID,
  key_secret: process.env.RAZORPAY_KEY_SECRET
})

// placing order using COD (cash on delivery)
const placeOrder = async (req,res)=>{
  
  try {
    const {userId, items,amount, address} = req.body;
    const orderData = {
      userId,
      items,
      amount,
      address,
      paymentMethod:'COD',
      payment:false,
      date:Date.now()
    }

    const newOrder = new orderModel(orderData);
    await newOrder.save()

    await userModel.findByIdAndUpdate(userId,{cartData:{}})
    res.json({success:true, message:"Order Placed"})

  } catch (error) {
      console.log(error)
      res.json({success:false,message:error.message})
  }
}

// placing order using stripe 
const placeOrderStripe = async (req,res)=>{

}

// placing order using razorpay
const placeOrderRazorpay = async (req,res)=>{
    try {
      const {userId,items,amount,address}=req.body
      const orderData={
        userId,
        items,
        address,
        amount,
        paymentMethod:"Razorpay",
        payment:false,
        date: Date.now()
      }
      const newOrder = new orderModel(orderData);
      await newOrder.save()

      const options = {
        amount: amount*100,
        currency:currency.toUpperCase(),
        receipt: newOrder._id.toString()
      }

      await razorpayInstance.orders.create(options,(error,order)=>{
        if (error){
          console.log(error)
          return res.json({success:false,message:error})
        }
        res.json({success:true,order})
      })

    } catch (error) {
      console.log(error)
       res.json({success:false,message:error.message})
    }
}


const verifyRazorpay = async (req,res)=>{
    try {
      const {userId,razorpay_order_id}=req.body
      const orderInfo = await razorpayInstance.orders.fetch(razorpay_order_id)
      if(orderInfo.status==='paid'){
        await orderModel.findByIdAndUpdate(orderInfo.receipt,{payment:true})
        await userModel.findByIdAndUpdate(userId,{cartData:{}})
        res.json({success:true,message:"Payment Successful"})
      }else{
        res.json({success:false,message:"Payment Failed"})
      }
    } catch (error) {
      console.log(error)
       res.json({success:false,message:error.message})
    }
}



// All orders data for admin panel
const allOrders= async (req,res)=>{
  try {
    const orders = await orderModel.find({})
    res.json({success:true,orders})
  } catch (error) {
    console.log(error)
    res.json({success:false,message:error.message})
  }
}

// user Order data for frontend
const userOrders = async (req,res)=>{
  try {
    const {userId} = req.body
    const orders = await orderModel.find({userId})
    res.json({success:true, orders})
  }
   catch (error) {
    console.log(error)
    res.json({success:false,message:error.message})
  }
}

// user Order data for frontend
const orderDetails =async (req,res)=>{
  try {

    console.log("isinide the orderdetailas");
    
    const {userId} = req.params;
    console.log(userId)
  
    const response = await orderModel.find({userId})
    console.log(response);
    res.json({success:true,response})

  } catch (error) {
     console.log(error)
    res.json({success:false,message:error.message})
  }
}



const updateStatus = async (req, res) => {
  try {
    const { orderId, itemId,userId,status } = req.body;


    console.log("status::",status);
    
    const order = await orderModel.findById(orderId);
    if (!order) {
      return res.json({ success: false, message: "Order not found" });
    }
    
    if(order.userId === userId){
      console.log("inside the if statement");
    

      await orderModel.updateOne(

  { _id: orderId },

  { $set: { "items.$[elem].status": status } },

  { arrayFilters: [{ "elem._id": itemId }] }

);
 
    }
    
    if (status === "Shipped") {
        console.log("Status inside shipped", status);
        
      const item = await productModel.find({_id:itemId})
      console.log("firstquantity check");
      
      console.log(item[0].availableQuantity);     
    await productModel.findByIdAndUpdate(
          item[0]._id, // must be the product ID
           { $inc: { availableQuantity: -1 } }
        );
        console.log("hellooo");
        
        console.log(item[0].availableQuantity);
      }
      
      console.log("status outside if ", status);
      
      console.log(itemId);

      order.status = status;
      await order.save();
  
      res.json({ success: true, message: "Status Updated" });
    }
    catch (error) {
    console.log(error);
    res.json({ success: false, message: error.message });
  }
};



const cancelOrder = async (req, res) => {
  try {
    const { orderId, itemId } = req.body;

    const order = await orderModel.findById(orderId);
    if (!order) {
       console.log("Order not found for ID:", orderId); // <-- Log this
      return res.json({ success: false, message: "Order not found" });
    }

    // const itemIdMongo = mongoose.Types.ObjectId(itemId);

    // Finding specific item in the order
    // const item = order.items.find({_id:itemIdMongo});
    // console.log(order);
    const item = order.items.find(item => item._id.toString() === itemId);


    console.log("below is item")
    console.log(item)
    if (!item) {
      return res.json({ success: false, message: "Item not found in order" });
    }

    // Disallow cancelling if already delivered or cancelled
    if (item.status === 'Delivered' || item.status === 'Cancelled') {
      return res.json({ success: false, message: `Cannot cancel a ${item.status} item.` });
    }

    // Restock the quantity if item is shipped or out for delivery
    if (item.status === 'Shipped' || item.status === 'OutForDelivery') {
      await productModel.findByIdAndUpdate(item._id, {
        $inc: { availableQuantity: item.quantity }
      });
    }

    // Update item status to "Cancelled"
    await orderModel.updateOne(
      { _id: orderId },
      { $set: { "items.$[elem].status": "Cancelled" } },
      { arrayFilters: [{ "elem._id": itemId }] }
    );

    return res.json({ success: true, message: 'Item cancelled successfully' });

  } catch (error) {
    console.log("Cancel Order Error:", error);
    res.json({ success: false, message: "Internal Server Error" });
  }
};


export {placeOrder,placeOrderStripe,placeOrderRazorpay,verifyRazorpay,allOrders,userOrders,orderDetails,updateStatus,cancelOrder}