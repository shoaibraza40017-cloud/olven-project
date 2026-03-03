import React, { useContext, useEffect, useState } from 'react'
import Title from '../components/Title'
import CartTotal from '../components/CartTotal'
import { assets } from '../assets/assets'
import { ShopContext } from '../context/ShopContext'
import axios from 'axios'
import { toast } from 'react-toastify'

const PlaceOrder = () => {

  const [method, setMethod] = useState('COD')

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
  const initPay = (order, dbOrderId) => {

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
            ...response,
            dbOrderId
          }

          const { data } = await axios.post(
            backendUrl + "/api/order/verifyRazorpay",
            verifyData,
            { headers: { Authorization: `Bearer ${token}` } }
          )

          if (data.success) {
            toast.success("Payment Successful")
            setCartItems({})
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

    if (getCartAmount() === 0) {
      toast.error("Your cart is empty")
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

      let finalAmount = getCartAmount() + delivery_fee

      if (appliedCoupon) {
        const discount = Math.round(
          (appliedCoupon.discount / 100) * getCartAmount()
        )
        finalAmount -= discount
      }

      const orderData = {
        address: formData,
        items: orderItems,
        amount: finalAmount
      }

      // ================= PAYMENT SWITCH =================
      switch (method) {

        case 'COD':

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

            const { order, dbOrderId } = responseRazorpay.data

            initPay(order, dbOrderId)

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
    }
  }

  return (
    <form
      onSubmit={onSubmitHandler}
      className='px-4 sm:px-[5vw] md:px-[7vw] lg:px-[8vw] flex flex-col sm:flex-row justify-between gap-4 pt-5 sm:pt-14 min-h-[80vh] border-t'
    >

      {/* LEFT SIDE */}
      <div className='flex flex-col gap-4 w-full md:max-w-[400px]'>

        <div className='text-xl sm:text-2xl my-3'>
          <Title text1={"DELIVERY"} text2={"INFORMATION"} />
        </div>

        <div className='flex gap-3'>
          <input required name='firstName' value={formData.firstName} onChange={onChangeHandler} placeholder='First Name' className='border border-gray-400 rounded py-2 px-3 w-full' />
          <input required name='lastName' value={formData.lastName} onChange={onChangeHandler} placeholder='Last Name' className='border border-gray-400 rounded py-2 px-3 w-full' />
        </div>

        <input required type='email' name='email' value={formData.email} onChange={onChangeHandler} placeholder='Email Address' className='border border-gray-400 rounded py-2 px-3 w-full' />

        <input required name='street' value={formData.street} onChange={onChangeHandler} placeholder='Street' className='border border-gray-400 rounded py-2 px-3 w-full' />

        <div className='flex gap-3'>
          <input required name='city' value={formData.city} onChange={onChangeHandler} placeholder='City' className='border border-gray-400 rounded py-2 px-3 w-full' />
          <input required name='state' value={formData.state} onChange={onChangeHandler} placeholder='State' className='border border-gray-400 rounded py-2 px-3 w-full' />
        </div>

        <div className='flex gap-3'>
          <input required type='number' name='zipcode' value={formData.zipcode} onChange={onChangeHandler} placeholder='Zipcode' className='border border-gray-400 rounded py-2 px-3 w-full' />
          <input required name='country' value={formData.country} onChange={onChangeHandler} placeholder='Country' className='border border-gray-400 rounded py-2 px-3 w-full' />
        </div>

        <input required type='number' name='phone' value={formData.phone} onChange={onChangeHandler} placeholder='Phone Number' className='border border-gray-400 rounded py-2 px-3 w-full' />

      </div>


      {/* RIGHT SIDE */}
      <div className='mt-8'>

        <CartTotal />

        <div className='mt-12'>
          <Title text1={"PAYMENT"} text2={"METHOD"} />

          <div className='flex gap-3 flex-col lg:flex-row mt-4'>

            <div onClick={() => setMethod('razorpay')} className='flex items-center gap-3 border p-3 cursor-pointer'>
              <p className={`min-w-3.5 h-3.5 border rounded-full ${method === 'razorpay' ? 'bg-green-400' : ''}`}></p>
              <img src={assets.razorpay_logo} className='h-5 mx-4' />
            </div>

            <div onClick={() => setMethod('COD')} className='flex items-center gap-3 border p-3 cursor-pointer'>
              <p className={`min-w-3.5 h-3.5 border rounded-full ${method === 'COD' ? 'bg-green-400' : ''}`}></p>
              <p className='text-sm text-gray-500 font-medium mx-4'>
                CASH ON DELIVERY
              </p>
            </div>

          </div>

          <div className='w-full text-end mt-8'>
            <button type='submit' className='bg-black text-white uppercase px-10 py-3 text-sm'>
              Place Order
            </button>
          </div>

        </div>
      </div>

    </form>
  )
}

export default PlaceOrder