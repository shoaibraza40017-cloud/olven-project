import dns from "dns";
dns.setDefaultResultOrder("ipv4first");

import express from 'express'
import cors from 'cors'
import 'dotenv/config'

// ✅ SQLite (no connectDB needed)
import './config/database.js'
import './config/initDb.js'

import connectClodinary from './config/cloudinary.js'
import userRouter from './routes/userRoute.js'
import productRouter from './routes/productRoute.js'
import cartRouter from './routes/cartRoute.js'
import orderRouter from './routes/orderRoute.js'
import wishlistRouter from './routes/WishlistRoute.js'
import reviewRouter from './routes/reviewRoutes.js'
import couponRouter from './routes/couponRoutes.js'

// App Config
const app = express()
const port = process.env.PORT || 4000

// Connect Cloudinary
connectClodinary()

// middlewares
app.use(express.json())
app.use(cors())

// Api End-Points
app.use('/api/user', userRouter)
app.use('/api/product', productRouter)
app.use('/api/cart', cartRouter)
app.use('/api/order', orderRouter)
app.use('/api/wishlist', wishlistRouter)
app.use("/api/reviews", reviewRouter)
app.use('/api/coupons', couponRouter)

app.get('/', (req, res) => {
  res.send("API Working properly")
})

app.listen(port, () => {
  console.log("Server Started on PORT: " + port)
})
