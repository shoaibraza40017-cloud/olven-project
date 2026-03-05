import express from 'express'
import adminAuth from '../middleware/adminAuth.js'
import authUser from '../middleware/auth.js'
import {placeOrder,placeOrderStripe,placeOrderRazorpay,allOrders,userOrders,updateStatus, cancelOrder, verifyRazorpay, orderDetails, dashboardStats} from '../controllers/orderController.js'

const orderRouter = express.Router()

// admin features
orderRouter.post('/list',adminAuth ,allOrders)
orderRouter.post('/status',adminAuth ,updateStatus)
orderRouter.post('/cancel', authUser, cancelOrder);

// admin cancel (same logic)
orderRouter.post('/admin-cancel', adminAuth, cancelOrder);

orderRouter.get("/dashboard", adminAuth, dashboardStats);


// payment features
orderRouter.post('/place',authUser,placeOrder)
orderRouter.post('/stripe',authUser,placeOrderStripe)
orderRouter.post('/razorpay',authUser, placeOrderRazorpay)

// Verify Payment
orderRouter.post('/verifyRazorpay',authUser,verifyRazorpay)

// user feature in frontend
orderRouter.post('/userorders',authUser,userOrders)
orderRouter.get('/orderDetails/:userId',authUser,orderDetails)


export default orderRouter