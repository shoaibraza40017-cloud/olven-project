import React, { useContext, useEffect, useState } from 'react'
import { ShopContext } from '../context/ShopContext'
import Title from '../components/Title'
import { assets } from '../assets/assets'
import CartTotal from '../components/CartTotal'
import CouponInput from '../components/CouponInput'
import RelatedProducts from '../components/RelatedProducts'
import { Link } from 'react-router-dom'
import { toast } from 'react-toastify'
import { motion, AnimatePresence } from 'framer-motion'

const Cart = () => {
  const { products, currency, cartItems, updateQuantity, navigate, getCartAmount } =
    useContext(ShopContext)

  const [cartData, setCartData] = useState([])
  const [hoveredItem, setHoveredItem] = useState(null)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    if (products.length > 0) {
      const tempData = []
      for (const items in cartItems) {
        for (const item in cartItems[items]) {
          if (cartItems[items][item] > 0) {
            tempData.push({
              _id: items,
              size: item,
              quantity: cartItems[items][item],
            })
          }
        }
      }
      setCartData(tempData)
      setIsLoading(false)
    }
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }, [cartItems, products])

  // const handleCheckout = () => {
  //   const token = localStorage.getItem('token')

  //   if (!token) {
  //     toast.error('Please login to continue checkout')
  //     localStorage.setItem('redirectAfterLogin', '/place-order')
  //     navigate('/login')
  //     return
  //   }

  //   if (getCartAmount() === 0) {
  //     toast.error('Your cart is empty')
  //     return
  //   }

  //   navigate('/place-order')
  // }

  const handleCheckout = () => {
  const token = localStorage.getItem("token");

  if (!token) {
    toast.error("Please login to continue checkout");
    localStorage.setItem("redirectAfterLogin", "/checkout");
    navigate("/login");
    return;
  }

  if (getCartAmount() === 0) {
    toast.error("Your cart is empty");
    return;
  }

  const checkoutItems = [];

for (const productId in cartItems) {
  for (const size in cartItems[productId]) {
    if (cartItems[productId][size] > 0) {

      const product = products.find(
        (p) => p._id === productId
      );

      if (product) {
        checkoutItems.push({
          _id: product._id,
          name: product.name,
          image: product.image,
          price: product.price,
          quantity: cartItems[productId][size],
          size,
        });
      }
    }
  }
}

navigate("/checkout", {
  state: {
    checkoutType: "cart",
    items: checkoutItems,
  },
});
};

  const similarSource = cartData.length > 0
    ? products.find((product) => product._id === cartData[0]._id)
    : null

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
    hidden: { x: -20, opacity: 0 },
    visible: {
      x: 0,
      opacity: 1,
      transition: {
        type: "spring",
        stiffness: 100,
        damping: 12
      }
    }
  }

  const summaryVariants = {
    hidden: { x: 20, opacity: 0 },
    visible: {
      x: 0,
      opacity: 1,
      transition: {
        type: "spring",
        stiffness: 100,
        damping: 12,
        delay: 0.3
      }
    }
  }

  const buttonVariants = {
    initial: { scale: 1 },
    hover: { 
      scale: 1.02,
      boxShadow: "0 10px 25px -5px rgba(0,0,0,0.2)",
      transition: { type: "spring", stiffness: 400, damping: 17 }
    },
    tap: { scale: 0.98 }
  }

  const quantityButtonVariants = {
    initial: { scale: 1 },
    hover: { scale: 1.1, backgroundColor: "#d1d5db" },
    tap: { scale: 0.9 }
  }

  if (isLoading) {
    return (
      <div className="pt-20 px-4 sm:px-[5vw] md:px-[7vw] lg:px-[8vw] min-h-[60vh] flex items-center justify-center">
        <motion.div
          animate={{
            scale: [1, 1.2, 1],
            rotate: [0, 180, 360],
          }}
          transition={{
            duration: 1.5,
            repeat: Infinity,
            ease: "easeInOut"
          }}
          className="w-12 h-12 border-4 border-gray-300 border-t-black rounded-full"
        />
      </div>
    )
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="min-h-screen mt-10 bg-gradient-to-b from-gray-50 to-white pt-16 sm:pt-20 px-4 sm:px-5 md:px-6 lg:px-8 pb-10"
    >
      {/* Header with animation */}
      <motion.div
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ type: "spring", stiffness: 100 }}
        className="mb-6 sm:mb-8"
      >
        <div className="flex items-center gap-3">
          <motion.div
            animate={{ 
              rotate: [0, 10, -10, 0],
              scale: [1, 1.1, 1]
            }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="w-10 h-10 bg-black rounded-full flex items-center justify-center"
          >
            <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
            </svg>
          </motion.div>
          <Title text1={'YOUR'} text2={'CART'} />
        </div>

        {/* Cart Stats for Mobile */}
        {cartData.length > 0 && (
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-sm text-gray-500 mt-2 ml-12"
          >
            {cartData.length} {cartData.length === 1 ? 'item' : 'items'} in your cart
          </motion.p>
        )}
      </motion.div>

      <div className="flex flex-col lg:flex-row gap-6 lg:gap-10">
        {/* LEFT: CART ITEMS */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="w-full lg:w-[60%] space-y-3 sm:space-y-4"
        >
          <AnimatePresence mode="popLayout">
            {cartData.length > 0 ? (
              cartData.map((item) => {
                const productData = products.find(
                  (product) => product._id === item._id
                )

                return (
                  <motion.div
                    key={`${item._id}-${item.size}`}
                    variants={itemVariants}
                    initial="hidden"
                    animate="visible"
                    exit={{ 
                      x: -100, 
                      opacity: 0,
                      transition: { duration: 0.3 }
                    }}
                    layout
                    onHoverStart={() => setHoveredItem(`${item._id}-${item.size}`)}
                    onHoverEnd={() => setHoveredItem(null)}
                    className="relative group"
                  >
                    <motion.div
                      animate={hoveredItem === `${item._id}-${item.size}` ? {
                        scale: 1.02,
                        boxShadow: "0 20px 25px -5px rgba(0,0,0,0.1)",
                      } : {
                        scale: 1,
                        boxShadow: "0 1px 3px 0 rgba(0,0,0,0.1)",
                      }}
                      transition={{ type: "spring", stiffness: 300 }}
                      className="bg-white rounded-2xl p-3 sm:p-4 border border-gray-100 overflow-hidden"
                    >
                      <div className="flex gap-3 sm:gap-4">
                        {/* Product Image with Hover Effect */}
                        <Link to={`/product/${productData._id}`} className="relative">
                          <motion.div
                            whileHover={{ scale: 1.05 }}
                            className="relative overflow-hidden rounded-xl bg-gray-50"
                          >
                            <img
                              src={productData.image[0]}
                              alt={productData.name}
                              className="w-16 h-20 sm:w-20 sm:h-24 object-contain p-2"
                            />
                            <motion.div
                              initial={{ x: '-100%' }}
                              animate={hoveredItem === `${item._id}-${item.size}` ? { x: '100%' } : { x: '-100%' }}
                              transition={{ duration: 0.5 }}
                              className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent"
                            />
                          </motion.div>
                        </Link>

                        <div className="flex-1 min-w-0">
                          <div className="flex justify-between items-start">
                            <div>
                              <Link to={`/product/${productData._id}`}>
                                <motion.p 
                                  className="font-medium text-sm sm:text-base truncate max-w-[150px] sm:max-w-[200px]"
                                  whileHover={{ color: '#000', x: 2 }}
                                >
                                  {productData.name}
                                </motion.p>
                              </Link>

                              <div className="flex items-center gap-2 sm:gap-3 mt-1 sm:mt-2">
                                <motion.span 
                                  key={productData.price}
                                  initial={{ scale: 1.2, color: '#000' }}
                                  animate={{ scale: 1, color: '#374151' }}
                                  className="font-semibold text-sm sm:text-base"
                                >
                                  {currency}{productData.price}
                                </motion.span>
                                <motion.span 
                                  whileHover={{ scale: 1.1, backgroundColor: '#e5e7eb' }}
                                  className="px-2 py-0.5 bg-gray-100 border rounded-lg text-xs font-medium"
                                >
                                  Size: {item.size}
                                </motion.span>
                              </div>
                            </div>

                            {/* Remove Button */}
                            <motion.button
                              whileHover={{ scale: 1.1, rotate: 90 }}
                              whileTap={{ scale: 0.9 }}
                              onClick={() => updateQuantity(item._id, item.size, 0)}
                              className="p-1.5 hover:bg-red-50 rounded-full transition-colors"
                            >
                              <img
                                src={assets.bin_icon}
                                alt="Remove"
                                className="w-4 h-4 sm:w-5 sm:h-5 opacity-60 hover:opacity-100"
                              />
                            </motion.button>
                          </div>

                          {/* Quantity Controls */}
                          <div className="flex items-center gap-2 sm:gap-3 mt-2 sm:mt-3">
                            <div className="flex items-center gap-1 sm:gap-2 bg-gray-100 rounded-xl p-1">
                              <motion.button
                                variants={quantityButtonVariants}
                                initial="initial"
                                whileHover="hover"
                                whileTap="tap"
                                onClick={() =>
                                  item.quantity > 1 &&
                                  updateQuantity(item._id, item.size, item.quantity - 1)
                                }
                                disabled={item.quantity <= 1}
                                className={`w-7 h-7 sm:w-8 sm:h-8 rounded-lg flex items-center justify-center text-lg font-medium transition-colors ${
                                  item.quantity <= 1 
                                    ? 'opacity-50 cursor-not-allowed' 
                                    : 'hover:bg-gray-200'
                                }`}
                              >
                                -
                              </motion.button>
                              
                              <motion.span 
                                key={item.quantity}
                                initial={{ scale: 1.2 }}
                                animate={{ scale: 1 }}
                                className="text-sm sm:text-base font-medium w-6 sm:w-8 text-center"
                              >
                                {item.quantity}
                              </motion.span>
                              
                              <motion.button
                                variants={quantityButtonVariants}
                                initial="initial"
                                whileHover="hover"
                                whileTap="tap"
                                onClick={() =>
                                  updateQuantity(item._id, item.size, item.quantity + 1)
                                }
                                className="w-7 h-7 sm:w-8 sm:h-8 rounded-lg hover:bg-gray-200 flex items-center justify-center text-lg font-medium transition-colors"
                              >
                                +
                              </motion.button>
                            </div>

                            {/* Item Total */}
                            <motion.div 
                              className="text-xs sm:text-sm text-gray-500"
                              animate={item.quantity > 0 ? {
                                scale: [1, 1.05, 1],
                              } : {}}
                            >
                              Total: <span className="font-semibold text-black">
                                {currency}{productData.price * item.quantity}
                              </span>
                            </motion.div>
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  </motion.div>
                )
              })
            ) : (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-center py-16 sm:py-20 bg-white rounded-2xl shadow-sm"
              >
                <motion.div
                  animate={{ 
                    scale: [1, 1.1, 1],
                    rotate: [0, 5, -5, 0]
                  }}
                  transition={{ duration: 2, repeat: Infinity }}
                  className="w-24 h-24 mx-auto mb-4 bg-gray-100 rounded-full flex items-center justify-center"
                >
                  <svg className="w-12 h-12 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
                  </svg>
                </motion.div>
                <p className="text-gray-500 mb-6">Your cart is feeling lonely...</p>
                <Link to="/collection">
                  <motion.button
                    variants={buttonVariants}
                    initial="initial"
                    whileHover="hover"
                    whileTap="tap"
                    className="bg-black text-white px-8 py-3 text-sm rounded-xl font-medium"
                  >
                    Add Products
                  </motion.button>
                </Link>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Continue Shopping Link */}
          {cartData.length > 0 && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
              className="text-center sm:text-left"
            >
              <Link to="/collection">
                <motion.span
                  whileHover={{ x: -5 }}
                  className="inline-flex items-center gap-2 text-sm text-gray-500 hover:text-black transition-colors"
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
                  </svg>
                  Continue Shopping
                </motion.span>
              </Link>
            </motion.div>
          )}
        </motion.div>

        {/* RIGHT: SUMMARY */}
        <motion.div
          variants={summaryVariants}
          initial="hidden"
          animate="visible"
          className="w-full lg:w-[40%]"
        >
          <div className="sticky top-24">
            {/* Summary Card */}
            <motion.div
              whileHover={{ boxShadow: "0 25px 50px -12px rgba(0,0,0,0.25)" }}
              className="bg-white rounded-2xl shadow-lg overflow-hidden border border-gray-100"
            >
              {/* Summary Header */}
              <div className="bg-gradient-to-r from-black to-gray-800 p-4 sm:p-5">
                <h3 className="text-white font-semibold flex items-center gap-2">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 7h6m0 10v-3m-3 3h.01M9 17h.01M9 14h.01M12 14h.01M15 11h.01M12 11h.01M9 11h.01M7 21h10a2 2 0 002-2V5a2 2 0 00-2-2H7a2 2 0 00-2 2v14a2 2 0 002 2z" />
                  </svg>
                  Order Summary
                </h3>
              </div>

              {/* Summary Content */}
              <div className="p-4 sm:p-6">
                {/* Coupon Input with Animation */}
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 }}
                >
                  <CouponInput />
                </motion.div>

                {/* Cart Total with Animation */}
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 }}
                  className="mt-4"
                >
                  <CartTotal />
                </motion.div>

                {/* Checkout Button */}
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.4 }}
                  className="mt-6"
                >
                  <motion.button
                    variants={buttonVariants}
                    initial="initial"
                    whileHover="hover"
                    whileTap="tap"
                    onClick={handleCheckout}
                    disabled={cartData.length === 0}
                    className={`w-full bg-black text-white py-3 sm:py-4 px-6 rounded-xl text-sm font-semibold tracking-wider relative overflow-hidden ${
                      cartData.length === 0 ? 'opacity-50 cursor-not-allowed' : ''
                    }`}
                  >
                    {/* Animated Background Effect */}
                    <motion.div
                      className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent"
                      animate={{
                        x: ['-100%', '100%'],
                      }}
                      transition={{
                        duration: 1.5,
                        repeat: Infinity,
                        repeatDelay: 1,
                      }}
                    />
                    
                    <span className="relative z-10 flex items-center justify-center gap-2">
                      PROCEED TO CHECKOUT
                      <motion.svg
                        animate={{ x: [0, 5, 0] }}
                        transition={{ duration: 1, repeat: Infinity }}
                        className="w-4 h-4" 
                        fill="none" 
                        stroke="currentColor" 
                        viewBox="0 0 24 24"
                      >
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                      </motion.svg>
                    </span>
                  </motion.button>

                  {/* Secure Checkout Badge */}
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.6 }}
                    className="flex items-center justify-center gap-2 mt-4 text-xs text-gray-500"
                  >
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                    </svg>
                    <span>Secure Checkout • SSL Encrypted</span>
                  </motion.div>
                </motion.div>
              </div>
            </motion.div>

            {/* Help Section */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.7 }}
              className="mt-4 p-4 bg-gray-50 rounded-xl text-xs text-gray-500 flex items-center justify-between"
            >
              <span>Need help?</span>
              <motion.a
                whileHover={{ color: '#000' }}
                href="/contact"
                className="flex items-center gap-1 hover:text-black transition-colors"
              >
                Contact Support
                <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </motion.a>
            </motion.div>
          </div>
        </motion.div>
      </div>

      {similarSource && (
        <RelatedProducts
          category={similarSource.category}
          subCategory={similarSource.subCategory}
          topwearCategory={similarSource.topwearCategory}
        />
      )}

      <style jsx>{`
        /* Custom Scrollbar */
        ::-webkit-scrollbar {
          width: 8px;
        }
        ::-webkit-scrollbar-track {
          background: #f1f1f1;
          border-radius: 10px;
        }
        ::-webkit-scrollbar-thumb {
          background: #888;
          border-radius: 10px;
        }
        ::-webkit-scrollbar-thumb:hover {
          background: #555;
        }
      `}</style>
    </motion.div>
  )
}

export default Cart