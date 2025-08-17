import React, { useContext, useEffect, useState } from 'react'
import { ShopContext } from '../context/ShopContext'
import Title from '../components/Title'
import { toast } from 'react-toastify'
import axios from 'axios'
 
const Orders = () => {
  const { currency, token, backendUrl,delivery_fee } = useContext(ShopContext)
  const trackingStages = ["OrderPlaced", "Packing", "Shipped", "OutForDelivery", "Delivered"]
 
  const [orderData, setOrderData] = useState([])
  const [userId,setUserId] = useState("")
  const [orderedDetails,setOrderedDetails] = useState([])
 
 
  const loadOrderData = async () => {
    try {
      if (!token) return
 
      const response = await axios.post(backendUrl + '/api/order/userorders', {}, { headers: { token } })
      if (response.data.success) {
        console.log(response.data.orders[0].userId);
        setUserId(response.data.orders[0].userId)
        let allOrdersItem = []
        response.data.orders.forEach(order => {
          order.items.forEach(item => {
            allOrdersItem.push({
              ...item,
              status: order.status,
              payment: order.payment,
              paymentMethod: order.paymentMethod,
              date: order.date,
              orderId: order._id,
            })
          })
        })
        setOrderData(allOrdersItem.reverse())
      }
    } catch (error) {
      console.log(error)
      toast.error(error.message)
    }
  }
 
 
  const cancelOrderHandler = async (orderId, itemId, status,size) => {
  try {
    if (status === 'Cancelled' || status === 'Delivered') {
      toast.error("Item has already been cancelled or delivered.");
      return;
    }
 
    const res = await axios.post(backendUrl + '/api/order/cancel', { orderId, itemId ,size}, { headers: { token }});
 
    if (res.data.success) {
      toast.success("Item cancelled successfully");
      loadOrderData();
    } else {
      toast.error(res.data.message);
    }
  } catch (error) {
    console.log(error);
    toast.error("Failed to cancel item");
  }
};
 
 
 
 const getOrderDetails = async () => {
  console.log("called getorder");
 
  const res = await axios.get(backendUrl + `/api/order/orderDetails/${userId}`, { headers: { token }});
  console.log(res.data.response[0].items[0].status);
  // console.log(res.data)
  setOrderedDetails(res.data.response)
};
 
 
 
useEffect(() => {
  loadOrderData()
}, [token])
 
useEffect(() => {
  if(userId){
    getOrderDetails()
  }
}, [userId])
 
 
  return (
    <div className='px-4 sm:px-[5vw] md:px-[7vw] lg:px-[8vw] pt-10 border-t'>
      <div className='text-2xl mb-4'>
        <Title text1="MY" text2="ORDERS" />
      </div>
 
      {orderData.length === 0 ? (
        <p className="text-center text-gray-500 mt-12">No orders found.</p>
      ) : (
        orderedDetails.map((itemss, index) => (
  <div
    key={itemss._id}
    className="mb-6 border border-gray-300 rounded-lg shadow-sm p-4"
  >
    {/* Order Header */}
    <div className="flex justify-between items-center mb-4">
      <p className="text-sm font-semibold text-gray-700">
        Address: {itemss.address.street},{itemss.address.city},{itemss.address.state},{itemss.address.zipcode}
      </p>
      <p className="text-sm text-gray-500">
        Placed on: {new Date(itemss.date).toLocaleDateString()}
      </p>
    </div>
 
    {/* Items inside order */}
    {itemss.items.map((item, inn) => (
      <div
        key={item._id + item.status}
        className="py-4 border-t flex flex-col md:flex-row gap-6"
      >
        <div className="flex gap-4 w-full md:w-[35%]">
          <img
            src={item.image[0]}
            alt={item.name}
            className="w-20 h-20 object-cover rounded"
          />
          <div>
            <p className="font-semibold text-base sm:text-lg">{item.name}</p>
 
            {/* Coupon/Price Logic */}
            {itemss.amount < itemss.items.reduce((sum, i) => sum + (i.price * i.quantity), 0) ? (
              <p className="text-sm font-semibold sm:text-base text-gray-600 mt-1">
                Amount (After Coupon): {currency}
                {(
                  (item.price * item.quantity /
                  itemss.items.reduce((sum, i) => sum + (i.price * i.quantity), 0))
                  * itemss.amount
                ).toFixed(2)}
              </p>
            ) : (
              <p className="text-sm font-semibold sm:text-base text-gray-600 mt-1">
                Price: {currency}{item.price * item.quantity + delivery_fee}
              </p>
            )}
 
            <p className="text-sm sm:text-base text-gray-600 mt-1">
              Actual Price: {currency}{item.price} | Shipping Fee: {delivery_fee}
            </p>
 
            <p className="text-sm sm:text-base text-gray-600 mt-1">
              Quantity: {item.quantity} | Size: {item.size}
            </p>
 
            <p className="text-sm text-gray-500 mt-2">
              Payment: {itemss.paymentMethod}
            </p>
          </div>
        </div>
 
        {/* Status + Cancel */}
        <div className="flex flex-col gap-4 w-full md:w-[65%]">
          <div className="flex justify-between items-center">
            <div className="flex items-center gap-2">
              <span
                className={`w-3 h-3 rounded-full ${
                  item.status === "Delivered"
                    ? "bg-green-500"
                    : item.status === "Cancelled"
                    ? "bg-red-500"
                    : "bg-yellow-500" // fallback for other statuses like "Pending"
                }`}
              ></span>
              <p className="text-sm sm:text-base">
                {item.status}
              </p>
            </div>
 
 
            {item.status !== "Delivered" && item.status !== "Cancelled" && (
              <button
                onClick={() => {
                  const confirmCancel = window.confirm("Are you sure you want to cancel this item?");
                  if (confirmCancel) cancelOrderHandler(itemss._id, item._id, item.status, item.size);
                }}
                className="text-xs sm:text-sm text-red-600 border border-red-600 px-3 py-1 rounded hover:bg-red-100 transition"
              >
                Cancel Item
              </button>
            )}
          </div>
 
          {/* Tracking Bar */}
            <div className="flex flex-col gap-2">
              <div className="flex items-center justify-between gap-2">
                {trackingStages.map((stage, i) => {
                  const currentIndex = trackingStages.indexOf(item.status);
           
                  // Check if cancelled
                  const isCancelled = item.status === "Cancelled";
                  const isCompleted = i <= currentIndex;
           
                  return (
                    <div key={i} className="flex items-center gap-1 flex-1">
                      <div
                        className={`w-4 h-4 rounded-full border-2 ${
                          isCancelled
                            ? "bg-red-500 border-red-500"
                            : isCompleted
                            ? "bg-green-500 border-green-500"
                            : "bg-white border-gray-400"
                        }`}
                      ></div>
                      {i < trackingStages.length - 1 && (
                        <div
                          className={`flex-1 h-1 ${
                            isCancelled
                              ? "bg-red-500"
                              : i < currentIndex
                              ? "bg-green-500"
                              : "bg-gray-300"
                          }`}
                        ></div>
                      )}
                    </div>
                  );
                })}
              </div>
           
              <div className="flex justify-between text-[10px] sm:text-xs text-gray-500 mt-1">
                {trackingStages.map((stage, i) => (
                  <span key={i} className="w-[20%] text-center">
                    {stage}
                  </span>
                ))}
              </div>
            </div>
 
        </div>
      </div>
    ))}
  </div>
))
      )}
       
    </div>
  )
}
 
export default Orders
 
 