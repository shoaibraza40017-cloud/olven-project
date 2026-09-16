import React, { useContext, useEffect, useState } from 'react'
import Title from '../components/Title'
import CartTotal from '../components/CartTotal'
import { assets } from '../assets/assets'
import { ShopContext } from '../context/ShopContext'
import axios from 'axios'
import { toast } from 'react-toastify'
import { motion, AnimatePresence } from 'framer-motion'

const PlaceOrder = () => {
const [isSubmitting, setIsSubmitting] = useState(false)
const [activeStep, setActiveStep] = useState(1)
const { getProductsData } = useContext(ShopContext);
const {
  navigate,
  token,
  backendUrl,
  cartItems,
  setCartItems,
  getCartAmount,
  delivery_fee,
  products,
  appliedCoupon
} = useContext(ShopContext)

const subtotal = getCartAmount();
const isCodAvailable = subtotal >= 1499;
const [method, setMethod] = useState(isCodAvailable ? 'COD' : 'razorpay')

useEffect(() => {
  if (!isCodAvailable && method === 'COD') {
    setMethod('razorpay')
  }
}, [isCodAvailable, method])

const [formData, setFormData] = useState({
  firstName: '',
  lastName: '',
  email: '',
  street: '',
  city: '',
  state: '',
  zipcode: '',
  country: '',
  phone: '',
})


// ================= ANIMATION VARIANTS =================

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.2
    }
  }
}

const itemVariants = {
  hidden: { y: 20, opacity: 0 },
  visible: {
    y: 0,
    opacity: 1,
    transition: {
      type: "spring",
      stiffness: 100,
      damping: 12
    }
  }
}

const paymentMethodVariants = {
  initial: { scale: 1 },
  hover: {
    scale: 1.02,
    boxShadow: "0 10px 25px rgba(0,0,0,0.15)",
    transition: {
      type: "spring",
      stiffness: 400,
      damping: 17
    }
  },
  tap: { scale: 0.98 }
}


// ================= LOGIN CHECK =================

useEffect(() => {
  if (!token) {
    toast.error("Please login first")
    navigate("/login")
  }
}, [token])


// ================= INPUT HANDLER =================

const onChangeHandler = (event) => {
  const name = event.target.name
  const value = event.target.value
  setFormData(data => ({ ...data, [name]: value }))
}


// ================= RAZORPAY INIT =================

const initPay = (order, orderData) => {

  const options = {
    key: import.meta.env.VITE_RAZORPAY_KEY_ID,
    amount: order.amount,
    currency: order.currency,
    name: "DudeDice",
    description: "Order Payment",
    order_id: order.id,

    handler: async function (response) {

      try {

        const verifyData = {
          razorpay_order_id: response.razorpay_order_id,
          razorpay_payment_id: response.razorpay_payment_id,
          razorpay_signature: response.razorpay_signature,

          items: orderData.items,
          amount: orderData.amount,
          address: orderData.address,
          orderFrom: "web"
        }

        const { data } = await axios.post(
          backendUrl + "/api/order/verifyRazorpay",
          verifyData,
          { headers: { Authorization: `Bearer ${token}` } }
        )

        if (data.success) {
          toast.success("Payment Successful")
          setCartItems({})
          await getProductsData();
          navigate("/orders")
        } else {
          toast.error("Payment Verification Failed")
        }

      } catch (error) {
        console.log(error)
        toast.error("Payment Error")
      }

    }
  }

  const rzp = new window.Razorpay(options)
  rzp.open()
}


// ================= SUBMIT HANDLER =================

const onSubmitHandler = async (event) => {

  event.preventDefault()
  setIsSubmitting(true)

  if (getCartAmount() === 0) {
    toast.error("Your cart is empty")
    setIsSubmitting(false)
    return
  }

  try {

    let orderItems = []

    for (const items in cartItems) {

      for (const size in cartItems[items]) {

        if (cartItems[items][size] > 0) {

          const product = products.find(p => p._id === items)

          if (product) {

            orderItems.push({
              _id: product._id,
              name: product.name,
              price: product.price,
              size: size,
              quantity: cartItems[items][size]
            })

          }
        }
      }
    }

    const subtotal = getCartAmount()
    const shippingCharge = subtotal >= 1499 ? 0 : delivery_fee
    let finalAmount = subtotal + shippingCharge

    if (appliedCoupon) {

      const discount = Math.round(
        (appliedCoupon.discount / 100) * subtotal
      )

      finalAmount -= discount

    }

    const orderData = {
      address: formData,
      items: orderItems,
      amount: finalAmount
    }

    switch (method) {

      case 'COD':

        if (!isCodAvailable) {
          toast.error("Cash on Delivery is only available for orders of ₹1,499 and above. Please use Online Payment.")
          setIsSubmitting(false)
          return
        }

        const { data } = await axios.post(
          backendUrl + "/api/order/place",
          orderData,
          { headers: { Authorization: `Bearer ${token}` } }
        )

        if (data.success) {

          toast.success("Order Placed Successfully")
          setCartItems({})
          navigate("/orders")

        } else {

          toast.error(data.message)

        }

        break


      case 'razorpay':

        const responseRazorpay = await axios.post(
          backendUrl + "/api/order/razorpay",
          orderData,
          { headers: { Authorization: `Bearer ${token}` } }
        )

        if (responseRazorpay.data.success) {

          const { order } = responseRazorpay.data

          initPay(order, orderData)

        } else {

          toast.error("Failed to initiate Razorpay")

        }

        break

      default:
        break
    }

  } catch (error) {

    console.log(error)
    toast.error("Something went wrong")

  } finally {

    setIsSubmitting(false)

  }

}

  return (
    <motion.form
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onSubmit={onSubmitHandler}
      className='min-h-screen bg-gradient-to-b mt-16 from-gray-50 to-white px-4 py-6 sm:px-6 md:px-8 lg:px-12'
    >
      {/* Progress Indicator for Mobile */}
      <div className='flex justify-center items-center gap-2 mb-6 md:hidden'>
        <motion.div 
          className={`h-2 w-16 rounded-full ${activeStep === 1 ? 'bg-black' : 'bg-gray-300'}`}
          animate={{ scale: activeStep === 1 ? 1.1 : 1 }}
        />
        <motion.div 
          className={`h-2 w-16 rounded-full ${activeStep === 2 ? 'bg-black' : 'bg-gray-300'}`}
          animate={{ scale: activeStep === 2 ? 1.1 : 1 }}
        />
      </div>

      <div className='max-w-7xl mx-auto  flex flex-col lg:flex-row gap-6 lg:gap-12'>
        {/* LEFT SIDE - Delivery Information */}
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className='flex-1 w-full '
          onClick={() => setActiveStep(1)}
        >
          <div className='bg-white rounded-2xl shadow-sm hover:shadow-md transition-shadow duration-300 p-4 sm:p-6 md:p-8'>
            <div className='flex items-center gap-3 mb-6'>
              <div className='w-10 h-10 rounded-full bg-black text-white flex items-center justify-center font-bold text-lg'>
                1
              </div>
              <Title text1={"DELIVERY"} text2={"INFORMATION"} />
            </div>

           <div className='space-y-4'>

  {/* Name */}
  <motion.div variants={itemVariants} className='grid grid-cols-2 gap-3'>
    <div>
      <label className='label'>First Name</label>
      <motion.input required name='firstName' value={formData.firstName} onChange={onChangeHandler} placeholder='John' className='input' />
    </div>
    <div>
      <label className='label'>Last Name</label>
      <motion.input required name='lastName' value={formData.lastName} onChange={onChangeHandler} placeholder='Doe' className='input' />
    </div>
  </motion.div>

  {/* Email */}
  <motion.div variants={itemVariants}>
    <label className='label'>Email Address</label>
    <motion.input required type='email' name='email' value={formData.email} onChange={onChangeHandler} placeholder='john@example.com' className='input' />
  </motion.div>

  {/* Street */}
  <motion.div variants={itemVariants}>
    <label className='label'>Street Address</label>
    <motion.input required name='street' value={formData.street} onChange={onChangeHandler} placeholder='123 Main St' className='input' />
  </motion.div>

  {/* City + State */}
  <motion.div variants={itemVariants} className='grid grid-cols-2 gap-3'>
    <div>
      <label className='label'>City</label>
      <motion.input required name='city' value={formData.city} onChange={onChangeHandler} placeholder='New York' className='input' />
    </div>
    <div>
      <label className='label'>State</label>
      <motion.input required name='state' value={formData.state} onChange={onChangeHandler} placeholder='NY' className='input' />
    </div>
  </motion.div>

  {/* Zip + Country */}
  <motion.div variants={itemVariants} className='grid grid-cols-2 gap-3'>
    <div>
      <label className='label'>Zipcode</label>
      <motion.input required type='number' name='zipcode' value={formData.zipcode} onChange={onChangeHandler} placeholder='10001' className='input' />
    </div>
    <div>
      <label className='label'>Country</label>
      <motion.input required name='country' value={formData.country} onChange={onChangeHandler} placeholder='USA' className='input' />
    </div>
  </motion.div>

  {/* Phone */}
  <motion.div variants={itemVariants}>
    <label className='label'>Phone Number</label>
    <motion.input required type='number' name='phone' value={formData.phone} onChange={onChangeHandler} placeholder='+1 234 567 8900' className='input' />
  </motion.div>

</div>
          </div>
        </motion.div>

        {/* RIGHT SIDE - Cart Total & Payment */}
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className='w-full lg:w-[400px]'
          onClick={() => setActiveStep(2)}
        >
          <div className='bg-white rounded-2xl shadow-sm hover:shadow-md transition-shadow duration-300 p-4 sm:p-6 md:p-8 sticky top-4'>
            <div className='flex items-center gap-3 mb-6'>
              <div className='w-10 h-10 rounded-full bg-black text-white flex items-center justify-center font-bold text-lg'>
                2
              </div>
              <Title text1={"CART"} text2={"SUMMARY"} />
            </div>

            {/* Cart Total Component */}
            <div className='mb-8'>
              <CartTotal />
            </div>

            {/* Payment Method */}
            <motion.div variants={itemVariants}>
              <Title text1={"PAYMENT"} text2={"METHOD"} />
              
              <div className='mt-4 space-y-3'>
                {/* Online Payment (Razorpay) Option */}
                <motion.div
                  variants={paymentMethodVariants}
                  initial="initial"
                  whileHover="hover"
                  whileTap="tap"
                  onClick={() => setMethod('razorpay')}
                  className={`relative overflow-hidden rounded-xl border-2 p-4 cursor-pointer transition-all duration-300 ${
                    method === 'razorpay' 
                      ? 'border-black bg-black/5' 
                      : 'border-gray-200 hover:border-gray-300'
                  }`}
                >
                  {method === 'razorpay' && (
                    <motion.div
                      layoutId="paymentIndicator"
                      className="absolute top-2 right-2 w-4 h-4 bg-black rounded-full"
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ type: "spring", stiffness: 500, damping: 30 }}
                    />
                  )}
                  <div className='flex items-start justify-between gap-3'>
                    <div className='flex items-start gap-3'>
                      <div className={`w-5 h-5 mt-0.5 rounded-full border-2 flex items-center justify-center transition-all duration-300 shrink-0 ${
                        method === 'razorpay' ? 'border-black' : 'border-gray-300'
                      }`}>
                        {method === 'razorpay' && (
                          <motion.div
                            initial={{ scale: 0 }}
                            animate={{ scale: 1 }}
                            className="w-3 h-3 bg-black rounded-full"
                          />
                        )}
                      </div>
                      <div>
                        <div className='flex items-center gap-2 flex-wrap'>
                          <p className='text-sm font-bold text-gray-800 tracking-wide'>
                            ONLINE PAYMENT
                          </p>
                          <span className='text-[10px] font-semibold bg-blue-100 text-blue-700 px-2 py-0.5 rounded-full'>
                            Instant & Secure
                          </span>
                        </div>
                        <p className='text-xs text-gray-500 mt-1 leading-relaxed'>
                          UPI (GPay, PhonePe, Paytm), Credit / Debit Cards, Net Banking & Wallets
                        </p>
                      </div>
                    </div>
                    <img 
                      src={assets.razorpay_logo} 
                      alt="Razorpay" 
                      className='h-5 object-contain shrink-0 mt-0.5'
                    />
                  </div>
                </motion.div>

                {/* COD Option */}
                <motion.div
                  variants={isCodAvailable ? paymentMethodVariants : {}}
                  initial="initial"
                  whileHover={isCodAvailable ? "hover" : undefined}
                  whileTap={isCodAvailable ? "tap" : undefined}
                  onClick={() => {
                    if (isCodAvailable) {
                      setMethod('COD');
                    } else {
                      toast.info("Cash on Delivery is only available on orders of ₹1,499 and above.");
                    }
                  }}
                  className={`relative overflow-hidden rounded-xl border-2 p-4 transition-all duration-300 ${
                    !isCodAvailable
                      ? 'border-gray-200 bg-gray-50 opacity-60 cursor-not-allowed'
                      : method === 'COD' 
                        ? 'border-black bg-black/5 cursor-pointer' 
                        : 'border-gray-200 hover:border-gray-300 cursor-pointer'
                  }`}
                >
                  {method === 'COD' && isCodAvailable && (
                    <motion.div
                      layoutId="paymentIndicator"
                      className="absolute top-2 right-2 w-4 h-4 bg-black rounded-full"
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                    />
                  )}
                  <div className='flex items-start justify-between gap-3'>
                    <div className='flex items-start gap-3'>
                      <div className={`w-5 h-5 mt-0.5 rounded-full border-2 flex items-center justify-center transition-all duration-300 shrink-0 ${
                        method === 'COD' && isCodAvailable ? 'border-black' : 'border-gray-300'
                      }`}>
                        {method === 'COD' && isCodAvailable && (
                          <motion.div
                            initial={{ scale: 0 }}
                            animate={{ scale: 1 }}
                            className="w-3 h-3 bg-black rounded-full"
                          />
                        )}
                      </div>
                      <div>
                        <div className='flex items-center gap-2'>
                          <p className='text-sm font-semibold text-gray-800'>
                            CASH ON DELIVERY
                          </p>
                        </div>
                        <p className='text-xs text-gray-500 mt-1 leading-relaxed'>
                          {isCodAvailable 
                            ? 'Pay with cash when your package arrives.' 
                            : 'Available only on orders of ₹1,499 and above.'}
                        </p>
                        {!isCodAvailable && subtotal > 0 && (
                          <p className='text-[11px] text-amber-700 font-medium mt-1.5'>
                            💡 Add items worth <b>₹{1499 - subtotal}</b> more to unlock Cash on Delivery
                          </p>
                        )}
                      </div>
                    </div>
                    <span className={`text-[10px] font-semibold px-2 py-0.5 rounded-full shrink-0 ${
                      isCodAvailable 
                        ? 'bg-green-100 text-green-700' 
                        : 'bg-amber-100 text-amber-700'
                    }`}>
                      {isCodAvailable ? 'Available' : 'Min ₹1,499'}
                    </span>
                  </div>
                </motion.div>
              </div>
            </motion.div>

            {/* Place Order Button */}
            <motion.div 
              variants={itemVariants}
              className='mt-8'
            >
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                type='submit'
                disabled={isSubmitting}
                className={`w-full bg-black text-white uppercase py-4 px-6 rounded-xl text-sm font-semibold tracking-wider relative overflow-hidden transition-all duration-300 ${
                  isSubmitting ? 'opacity-75 cursor-not-allowed' : 'hover:bg-gray-800'
                }`}
              >
                {isSubmitting ? (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="flex items-center justify-center gap-2"
                  >
                    <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                    <span>Processing...</span>
                  </motion.div>
                ) : (
                  'Place Order'
                )}
              </motion.button>
            </motion.div>

            {/* Secure Payment Badge */}
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
              className='mt-4 flex items-center justify-center gap-2 text-xs text-gray-500'
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
              </svg>
              <span>Secure Payment • 100% Protected</span>
            </motion.div>
          </div>
        </motion.div>
      </div>

      <style jsx>{`
        .input-highlight {
          animation: highlight 0.3s ease-out;
        }
        
        @keyframes highlight {
          0% {
            background-color: rgba(0, 0, 0, 0.05);
            border-color: black;
          }
          100% {
            background-color: transparent;
            border-color: #e5e7eb;
          }
        }

        /* Remove spinner from number inputs */
        input[type=number]::-webkit-inner-spin-button,
        input[type=number]::-webkit-outer-spin-button {
          -webkit-appearance: none;
          margin: 0;
        }
        input[type=number] {
          -moz-appearance: textfield;
        }
      `}</style>
    </motion.form>
  )
}

export default PlaceOrder