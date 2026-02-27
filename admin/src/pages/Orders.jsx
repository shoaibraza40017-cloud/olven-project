import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { toast } from 'react-toastify';
import { assets } from '../assets/assets';
import { backendUrl } from '../App';

const Orders = ({ token }) => {
  const [orders, setOrders] = useState([]);
  const [selectedStatus, setSelectedStatus] = useState('All');
  const [loading, setLoading] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [sortOrder, setSortOrder] = useState('newest');

  // Fetch orders from the backend
  const fetchAllOrders = async () => {
    if (!token) {
      return null;
    }
    setLoading(true);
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
    } finally {
      setLoading(false);
    }
  };

  // Change status handler
const statusHandler = async (event, orderId, itemId) => {
  try {
    const response = await axios.post(
      `${backendUrl}/api/order/status`,
      {
        orderId,
        itemId,
        status: event.target.value,
      },
      {
        headers: { token }, // keep as-is
      }
    );

    if (response.data.success) {
      toast.success("Order status updated successfully");
      await fetchAllOrders();
    } else {
      toast.error(response.data.message);
    }
  } catch (error) {
    console.error(error);
    toast.error("Status update failed");
  }
};

  // Filter and sort orders
  const filteredOrders = orders
  .filter(order => {
    if (selectedStatus === "All") return true;
    return order.items.some(item => item.status === selectedStatus);
  })
  .filter(order =>
    searchTerm === "" ||
    order.address.firstName.toLowerCase().includes(searchTerm.toLowerCase()) ||
    order.address.lastName.toLowerCase().includes(searchTerm.toLowerCase()) ||
    order._id.toLowerCase().includes(searchTerm.toLowerCase())
  )
  .sort((a, b) =>
    sortOrder === "newest" ? b.date - a.date : a.date - b.date
  );

  // Get status color
  const getStatusColor = (status) => {
    const colors = {
      'OrderPlaced': 'bg-blue-100 text-blue-800',
      'Packing': 'bg-yellow-100 text-yellow-800',
      'Shipped': 'bg-purple-100 text-purple-800',
      'OutForDelivery': 'bg-orange-100 text-orange-800',
      'Delivered': 'bg-green-100 text-green-800',
      'Cancelled': 'bg-red-100 text-red-800'
    };
    return colors[status] || 'bg-gray-100 text-gray-800';
  };

  useEffect(() => {
    fetchAllOrders();
  }, [token]);

  // Stats calculation
  const totalOrders = orders.length;
  const pendingOrders = orders.filter(o => o.status !== 'Delivered' && o.status !== 'Cancelled').length;
  const deliveredOrders = orders.filter(order => order.items.some(item => item.status === "Delivered")).length;
  const cancelledOrders = orders.filter(order =>
  order.items.some(item => item.status === "Cancelled")
).length;

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 py-6 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Header Section */}
        <div className="mb-8">
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">Order Management</h1>
          <p className="text-gray-600 text-sm md:text-base">Manage and track all your orders in one place</p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 md:gap-4 mb-6">
          <div className="bg-white rounded-lg shadow-md p-4 border-l-4 border-blue-500">
            <p className="text-xs md:text-sm text-gray-600">Total Orders</p>
            <p className="text-xl md:text-2xl font-bold text-gray-900">{totalOrders}</p>
          </div>
          <div className="bg-white rounded-lg shadow-md p-4 border-l-4 border-yellow-500">
            <p className="text-xs md:text-sm text-gray-600">Pending</p>
            <p className="text-xl md:text-2xl font-bold text-gray-900">{pendingOrders}</p>
          </div>
          <div className="bg-white rounded-lg shadow-md p-4 border-l-4 border-green-500">
            <p className="text-xs md:text-sm text-gray-600">Delivered</p>
            <p className="text-xl md:text-2xl font-bold text-gray-900">{deliveredOrders}</p>
          </div>
          <div className="bg-white rounded-lg shadow-md p-4 border-l-4 border-red-500">
            <p className="text-xs md:text-sm text-gray-600">Cancelled</p>
            <p className="text-xl md:text-2xl font-bold text-gray-900">{cancelledOrders}</p>
          </div>
        </div>

        {/* Search and Filter Section */}
        <div className="bg-white rounded-lg shadow-md p-4 md:p-6 mb-6">
          <div className="flex flex-col md:flex-row gap-4 justify-between items-center">
            {/* Status Toggle Buttons */}
            <div className="flex flex-wrap gap-2 w-full md:w-auto">
              {['All', 'OrderPlaced', 'Packing', 'Shipped', 'OutForDelivery', 'Delivered', 'Cancelled'].map(status => (
                <button
                  key={status}
                  onClick={() => setSelectedStatus(status)}
                  className={`px-3 md:px-4 py-1.5 md:py-2 rounded-full text-xs md:text-sm font-medium transition-all duration-200 whitespace-nowrap ${
                    selectedStatus === status 
                      ? 'bg-gradient-to-r from-pink-500 to-purple-600 text-white shadow-md transform scale-105' 
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  {status.replace(/([A-Z])/g, ' $1').trim()}
                </button>
              ))}
            </div>

            {/* Search and Sort */}
            <div className="flex gap-2 w-full md:w-auto">
              <input
                type="text"
                placeholder="Search by name or order ID..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="flex-1 md:w-64 px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-500 text-sm"
              />
              <select
                value={sortOrder}
                onChange={(e) => setSortOrder(e.target.value)}
                className="px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-500 text-sm"
              >
                <option value="newest">Newest First</option>
                <option value="oldest">Oldest First</option>
              </select>
            </div>
          </div>
        </div>

        {/* Orders Display */}
        <div>
          {loading ? (
            <div className="flex justify-center items-center h-64">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-pink-600"></div>
            </div>
          ) : filteredOrders.length === 0 ? (
            <div className="bg-white rounded-lg shadow-md p-12 text-center">
              <img src={assets.empty_orders} alt="No orders" className="w-32 h-32 mx-auto mb-4 opacity-50" />
              <p className="text-gray-500 text-lg">No orders found</p>
              <p className="text-gray-400 text-sm mt-2">Try adjusting your filters or search term</p>
            </div>
          ) : (
            <div className="space-y-4">
              {filteredOrders.map((order, index) => (
                <div 
                  key={index} 
                  className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition-shadow duration-300"
                >
                  {/* Order Header */}
                  <div className="bg-gradient-to-r from-gray-50 to-gray-100 p-4 border-b flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2">
                    <div className="flex items-center gap-3">
                      <div className="bg-pink-100 p-2 rounded-lg">
                        <img src={assets.parcel_icon} alt="Parcel" className="w-6 h-6" />
                      </div>
                      <div>
                        <p className="font-semibold text-gray-900">Order #{order._id.slice(-8)}</p>
                        <p className="text-xs text-gray-500">{new Date(order.date).toLocaleString()}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className={`px-3 py-1 rounded-full text-xs font-semibold ${getStatusColor(order.status)}`}>
                        {order.status}
                      </span>
                      <span className={`px-3 py-1 rounded-full text-xs font-semibold ${order.payment ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'}`}>
                        {order.payment ? 'Paid' : 'Pending'}
                      </span>
                    </div>
                  </div>

                  {/* Order Details */}
                  <div className="p-4">
                    <div className="flex flex-col lg:flex-row gap-4">
                      {/* Customer Info */}
                      <div className="flex-1">
                        <div className="bg-gray-50 rounded-lg p-3">
                          <h4 className="font-semibold text-gray-700 mb-2 flex items-center gap-2">
                            <span className="w-2 h-2 bg-pink-500 rounded-full"></span>
                            Customer Details
                          </h4>
                          <p className="text-sm font-medium text-gray-800">
                            {order.address.firstName} {order.address.lastName}
                          </p>
                          <p className="text-xs text-gray-600 mt-1">{order.address.phone}</p>
                          <p className="text-xs text-gray-600 mt-1">
                            {order.address.street}, {order.address.city}, {order.address.state}, {order.address.country} - {order.address.zipcode}
                          </p>
                        </div>
                      </div>

                      {/* Payment Info */}
                      <div className="flex-1">
                        <div className="bg-gray-50 rounded-lg p-3">
                          <h4 className="font-semibold text-gray-700 mb-2 flex items-center gap-2">
                            <span className="w-2 h-2 bg-green-500 rounded-full"></span>
                            Payment Details
                          </h4>
                          <p className="text-xs text-gray-600">Method: {order.paymentMethod}</p>
                          <p className="text-xs text-gray-600">Items: {order.items.length}</p>
                          <div className="mt-2">
                            {order.amount < order.items.reduce((total, item) => total + (item.price * item.quantity), 0) ? (
                              <div className="space-y-1">
                                <p className="text-xs text-gray-500 line-through">Original: ${order.items.reduce((total, item) => total + (item.price * item.quantity), 0) + 10}</p>
                                <p className="text-sm font-bold text-green-600">Discounted: ${order.amount + 10}</p>
                                <p className="text-xs text-gray-400">(Including $10 shipping + coupon applied)</p>
                              </div>
                            ) : (
                              <div>
                                <p className="text-sm font-bold text-gray-800">Total: ${order.amount + 10}</p>
                                <p className="text-xs text-gray-400">(Including $10 shipping)</p>
                              </div>
                            )}
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Items */}
                    <div className="mt-4">
                      <h4 className="font-semibold text-gray-700 mb-3">Order Items</h4>
                      <div className="space-y-3">
                        {order.items.map((item, idx) => (
                          <div key={idx} className="bg-gray-50 rounded-lg p-3 flex flex-col sm:flex-row gap-3 items-start">
                            <img
                              src={item.image?.[0]}
                              alt={item.name}
                              className="w-16 h-16 object-cover rounded-lg shadow-sm"
                            />
                            <div className="flex-1">
                              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                                <div>
                                  <p className="font-medium text-gray-800">{item.name}</p>
                                  <div className="flex gap-3 text-xs text-gray-600 mt-1">
                                    <span>Qty: {item.quantity}</span>
                                    <span>Size: {item.size}</span>
                                    <span>Price: ${item.price}</span>
                                  </div>
                                </div>
                                
                                {/* Status Selector */}
                                <select
                                disabled={item.status === "Cancelled" && item.cancelledBy === "USER"}
                                className={`px-3 py-1.5 border rounded-lg text-xs
                                  ${item.status === "Cancelled" && item.cancelledBy === "USER"
                                    ? "bg-gray-200 cursor-not-allowed"
                                    : "bg-white"}
                                `}
                                 value={item.status}
                                onChange={(e) =>
                                  statusHandler(
                                    e,
                                    order._id,   // order ID
                                    item._id,    // ✅ ITEM ID (NOT order id)
                                    item.size    // ✅ size
                                  )
                                }
                                  className="px-3 py-1.5 border border-gray-300 rounded-lg text-xs focus:outline-none focus:ring-2 focus:ring-pink-500 bg-white"
                                >
                                  <option value="OrderPlaced">Order Placed</option>
                                  <option value="Packing">Packing</option>
                                  <option value="Shipped">Shipped</option>
                                  <option value="OutForDelivery">Out for Delivery</option>
                                  <option value="Delivered">Delivered</option>
                                  <option value="Cancelled">Cancelled</option>
                                </select>
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Orders;