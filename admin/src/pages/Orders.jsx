

import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { toast } from 'react-toastify';
import { assets } from '../assets/assets';
import { backendUrl } from '../App'; // Import the backendUrl

const Orders = ({ token }) => {
  const [orders, setOrders] = useState([]);
  const [selectedStatus, setSelectedStatus] = useState('All');

  // Fetch orders from the backend
  const fetchAllOrders = async () => {
    if (!token) {
      return null;
    }
    try {
      const response = await axios.post(`${backendUrl}/api/order/list`, {}, { headers: { token } });
      if (response.data.success) {
        setOrders(response.data.orders);
      } else {
        toast.error(response.data.message);
      }
    } catch (error) {
      console.log(error);
      toast.error(error.message);
    }
  };

  // Change status handler
  const statusHandler = async (event, orderId,itemId,userId,size) => {
    try {
      const response = await axios.post(
        `${backendUrl}/api/order/status`,
        { orderId,itemId,userId,size, status: event.target.value },
        { headers: { token } }
      );
      if (response.data.success) {
        toast.success('Order status updated');
        await fetchAllOrders(); // Refresh orders
      } else {
        toast.error(response.data.message);
      }
    } catch (error) {
      console.log(error);
      toast.error(error.message);
    }
  };
 

  // Filter orders based on the selected status
  const filteredOrders = selectedStatus === 'All' ? orders : orders.filter(order => order.status === selectedStatus);

  useEffect(() => {
    fetchAllOrders();
  }, [token]);

  return (
    <div>
      <h3>Orders Page</h3>

      {/* Toggle buttons for different statuses */}
      <div className="flex space-x-4 mb-4">
        {['All', 'OrderPlaced', 'Packing', 'Shipped', 'OutForDelivery', 'Delivered', 'Cancelled'].map(status => (
          <button
            key={status}
            onClick={() => setSelectedStatus(status)}
            className={`px-4 py-2 border rounded ${
              selectedStatus === status ? 'bg-pink-200 text-black' : 'bg-gray-200'
            }`}
          >
            {status}
          </button>
        ))}
      </div>

      {/* Display filtered orders based on the selected status */}
      <div>
        {filteredOrders.length === 0 ? (
          <p>No orders found for this status.</p>
        ) : (
          filteredOrders.map((order, index) => (
            
            <div key={index} className="grid grid-cols-1 sm:grid-cols-[0.5fr_2fr_1fr] lg:grid-cols-[0.5fr_2fr_1fr_1fr_1fr] gap-3 items-start border border-gray-200 p-5 md:p-8 my-3 md:my-4 text-xs sm:text-sm text-gray-700">
              <img src={assets.parcel_icon} alt="" className="w-12" />
              <div>
                <div>
                  {order.items.map((item, index) => {
                    return (
                     <p key={index} className="py-0.5 flex gap-3 items-center ">
                       <img
  src={item.image?.[0]}
  alt={item.name}
  className="w-20 h-20 object-cover rounded"
/>
                        {item.name} x {item.quantity} <span>Size: {item.size}</span>
                      </p>
                    );
                  })}
                </div>
                <p className="mt-3 mb-2 font-medium"> Customer Name: { order.address.firstName + '  ' + order.address.lastName}</p>
                <div>
                  <p> Customer Address: {order.address.street + ', ' + order.address.city + ', ' + order.address.state + ', ' + order.address.country + ', ' + order.address.zipcode}</p>
                </div>
                <p>{order.address.phone}</p>
              </div>

              <div>
                <p className="text-sm sm:text-[15px]">Items:{order.items.length}</p>
                <p className="mt-3">PaymentMethod: {order.paymentMethod}</p>
                <p>Payment: {order.payment ? 'Done' : 'Pending'}</p>
                <p>Date: {new Date(order.date).toLocaleDateString()}</p>
              </div>
              {order.amount < order.items.reduce((total, item) => total + (item.price * item.quantity), 0) ? (
                <p className=''>
                  Actual Amount : <span className="text-sm text-gray-800 font-bold">
                    {'$' + (order.items.reduce((total, item) => total + (item.price * item.quantity), 0) + 10)}
                  </span>
                  <br/>
                  Amount (Coupon Applied): <span className="text-sm text-gray-800 font-bold">
                    {'$' + (order.amount + 10)}
                  </span>
                  <br/>
                  <span className="text-xs text-gray-500">(Including $10 shipping fee)</span>
                </p>
              ) : (
                <p className=''>
                  Price: <span className="text-sm text-gray-800 font-bold">
                    {'$' + (order.amount + 10)}
                  </span>
                  <br/>
                  <span className="text-xs text-gray-500">No Coupon Added</span> <br/>
                  <span className="text-xs text-gray-500">(Including $10 shipping fee)</span>
                </p>
              )}
 
                

               {
                
                order.items.map((item,index)=>{
                  return(
                    <div>
                          <select  value={item.status} onChange={(event) => statusHandler(event, order._id,item._id,order.userId,item.size)} className="p-2 font-semibold">
                           <option value="OrderPlaced">Order Placed</option>
                          <option value="Packing">Packing</option>
                          <option value="Shipped">Shipped</option>
                          <option value="OutForDelivery">Out for Delivery</option>
                          <option value="Delivered">Delivered</option>
                          <option value="Cancelled">Cancelled</option>
                        </select>
                    </div>
                  )
                })
               }


            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default Orders;
