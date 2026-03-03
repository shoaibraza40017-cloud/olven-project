import React, { useContext, useEffect, useState } from 'react'
import { ShopContext } from '../context/ShopContext'
import Title from '../components/Title'
import { assets } from '../assets/assets'
import CartTotal from '../components/CartTotal'
import CouponInput from '../components/CouponInput'
import { Link } from 'react-router-dom'
import { toast } from 'react-toastify'

const Cart = () => {
  const { products, currency, cartItems, updateQuantity, navigate, getCartAmount } =
    useContext(ShopContext)

  const [cartData, setCartData] = useState([])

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
    }
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }, [cartItems, products])

  const handleCheckout = () => {
    const token = localStorage.getItem('token')

    if (!token) {
      toast.error('Please login to continue checkout')
      localStorage.setItem('redirectAfterLogin', '/place-order')
      navigate('/login')
      return
    }

    if (getCartAmount() === 0) {
      toast.error('Your cart is empty')
      return
    }

    navigate('/place-order')
  }

  return (
    <div className="pt-20 px-4 sm:px-[5vw] md:px-[7vw] lg:px-[8vw] border-t">
      <div className="text-2xl mb-6">
        <Title text1={'YOUR'} text2={'CART'} />
      </div>

      <div className="flex flex-col lg:flex-row gap-10">

        {/* LEFT: CART ITEMS */}
        <div className="w-full lg:w-[60%] space-y-4">
          {cartData.length > 0 ? (
            cartData.map((item, index) => {
              const productData = products.find(
                (product) => product._id === item._id
              )

              return (
                <div
                  key={index}
                  className="flex gap-4 bg-white border rounded-xl p-4 shadow-sm"
                >
                  <Link to={`/product/${productData._id}`}>
                    <img
                      src={productData.image[0]}
                      className="w-20 h-24 object-contain rounded"
                    />
                  </Link>

                  <div className="flex-1">
                    <p className="font-medium text-sm sm:text-base">
                      {productData.name}
                    </p>

                    <div className="flex items-center gap-3 mt-2 text-sm">
                      <span className="font-semibold">
                        {currency}{productData.price}
                      </span>
                      <span className="px-2 py-0.5 bg-gray-100 border rounded text-xs">
                        {item.size}
                      </span>
                    </div>

                    {/* Quantity */}
                    <div className="flex items-center gap-2 mt-3">
                      <button
                        onClick={() =>
                          item.quantity > 1 &&
                          updateQuantity(item._id, item.size, item.quantity - 1)
                        }
                        className="w-7 h-7 rounded bg-gray-200 hover:bg-gray-300"
                      >
                        -
                      </button>
                      <span className="text-sm">{item.quantity}</span>
                      <button
                        onClick={() =>
                          updateQuantity(item._id, item.size, item.quantity + 1)
                        }
                        className="w-7 h-7 rounded bg-gray-200 hover:bg-gray-300"
                      >
                        +
                      </button>
                    </div>
                  </div>

                  {/* Remove */}
                  <img
                    src={assets.bin_icon}
                    className="w-5 h-5 cursor-pointer mt-1"
                    onClick={() => updateQuantity(item._id, item.size, 0)}
                  />
                </div>
              )
            })
          ) : (
            <div className="text-center py-20">
              <p className="mb-4">Your cart is empty</p>
              <Link to="/collection">
                <button className="bg-black text-white px-6 py-2 text-sm">
                  Add Products
                </button>
              </Link>
            </div>
          )}
        </div>

        {/* RIGHT: SUMMARY */}
        <div className="w-full lg:w-[40%] bg-gray-50 rounded-xl p-5">
          <CouponInput />
          <CartTotal />
          <button
            onClick={handleCheckout}
            className="w-full mt-6 bg-black text-white py-3 text-sm rounded"
          >
            PROCEED TO CHECKOUT
          </button>
        </div>
      </div>
    </div>
  )
}

export default Cart