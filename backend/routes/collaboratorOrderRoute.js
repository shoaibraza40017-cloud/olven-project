// import express from 'express'
// import adminAuth from '../middleware/adminAuth.js'
// import authUser from '../middleware/auth.js'
// import {placeOrder,placeOrderStripe,placeOrderRazorpay,allOrders,userOrders,updateStatus, cancelOrder, verifyRazorpay, orderDetails} from '../controllers/collaboratorOrderController.js'

// const orderRouter = express.Router()

// // admin features
// orderRouter.post('/list-avish',adminAuth ,allOrders)
// orderRouter.post('/status-avish',adminAuth ,updateStatus)
// orderRouter.post('/cancel-avish',authUser , cancelOrder);


// // payment features
// orderRouter.post('/place-avish',authUser,placeOrder)
// orderRouter.post('/stripe-avish',authUser,placeOrderStripe)
// orderRouter.post('/razorpay-avish',authUser, placeOrderRazorpay)

// // Verify Payment
// orderRouter.post('/verifyRazorpay-avish',authUser,verifyRazorpay)

// // user feature in frontend
// orderRouter.post('/userorders-avish',authUser,userOrders)
// orderRouter.get('/orderDetails-avish/:orderId', authUser, orderDetails);

// export default orderRouter