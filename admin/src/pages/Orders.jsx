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
          headers: { token },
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
      order._id.toLowerCase().includes(searchTerm.toLowerCase()) ||
      (order.orderType && order.orderType.toLowerCase().includes(searchTerm.toLowerCase()))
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
  const pendingOrders = orders.filter(order => 
    order.items.some(item => item.status !== 'Delivered' && item.status !== 'Cancelled')
  ).length;
  const deliveredOrders = orders.filter(order =>
    order.items.some(item => item.status === "Delivered")
  ).length;
  const cancelledOrders = orders.filter(order =>
    order.items.some(item => item.status === "Cancelled")
  ).length;
  const paidOrders = orders.filter(order => order.payment === true).length;

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 py-4 sm:py-6 px-3 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Header Section */}
        <div className="mb-6 sm:mb-8">
          <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 mb-1 sm:mb-2">Order Management</h1>
          <p className="text-gray-600 text-xs sm:text-sm md:text-base">Manage and track all your orders in one place</p>
        </div>

        {/* Stats Cards - Mobile First Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-5 gap-2 sm:gap-3 md:gap-4 mb-4 sm:mb-6">
          <div className="bg-white rounded-lg shadow-md p-3 sm:p-4 border-l-4 border-blue-500">
            <p className="text-xs sm:text-sm text-gray-600">Total Orders</p>
            <p className="text-lg sm:text-xl md:text-2xl font-bold text-gray-900">{totalOrders}</p>
          </div>
          <div className="bg-white rounded-lg shadow-md p-3 sm:p-4 border-l-4 border-yellow-500">
            <p className="text-xs sm:text-sm text-gray-600">Pending</p>
            <p className="text-lg sm:text-xl md:text-2xl font-bold text-gray-900">{pendingOrders}</p>
          </div>
          <div className="bg-white rounded-lg shadow-md p-3 sm:p-4 border-l-4 border-green-500">
            <p className="text-xs sm:text-sm text-gray-600">Delivered</p>
            <p className="text-lg sm:text-xl md:text-2xl font-bold text-gray-900">{deliveredOrders}</p>
          </div>
          <div className="bg-white rounded-lg shadow-md p-3 sm:p-4 border-l-4 border-red-500">
            <p className="text-xs sm:text-sm text-gray-600">Cancelled</p>
            <p className="text-lg sm:text-xl md:text-2xl font-bold text-gray-900">{cancelledOrders}</p>
          </div>
          <div className="bg-white rounded-lg shadow-md p-3 sm:p-4 border-l-4 border-purple-500 col-span-2 lg:col-span-1">
            <p className="text-xs sm:text-sm text-gray-600">Paid</p>
            <p className="text-lg sm:text-xl md:text-2xl font-bold text-gray-900">{paidOrders}</p>
          </div>
        </div>

        {/* Search and Filter Section */}
        <div className="bg-white rounded-lg shadow-md p-3 sm:p-4 md:p-6 mb-4 sm:mb-6">
          <div className="flex flex-col gap-3 sm:gap-4">
            {/* Status Toggle Buttons - Horizontal Scroll on Mobile */}
            <div className="overflow-x-auto pb-2 -mx-3 px-3 sm:mx-0 sm:px-0">
              <div className="flex gap-1.5 sm:gap-2 min-w-max sm:min-w-0 sm:flex-wrap">
                {['All', 'OrderPlaced', 'Packing', 'Shipped', 'OutForDelivery', 'Delivered', 'Cancelled'].map(status => (
                  <button
                    key={status}
                    onClick={() => setSelectedStatus(status)}
                    className={`px-2.5 sm:px-3 md:px-4 py-1 sm:py-1.5 md:py-2 rounded-full text-xs sm:text-sm font-medium transition-all duration-200 whitespace-nowrap ${
                      selectedStatus === status 
                        ? 'bg-gradient-to-r from-pink-500 to-purple-600 text-white shadow-md scale-105' 
                        : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                    }`}
                  >
                    {status.replace(/([A-Z])/g, ' $1').trim()}
                  </button>
                ))}
              </div>
            </div>

            {/* Search and Sort - Stack on Mobile */}
            <div className="flex flex-col sm:flex-row gap-2 sm:gap-2">
              <input
                type="text"
                placeholder="Search by name, order ID or order type..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full sm:flex-1 lg:w-64 px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-500 text-sm"
              />
              <select
                value={sortOrder}
                onChange={(e) => setSortOrder(e.target.value)}
                className="w-full sm:w-auto px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-500 text-sm"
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
              <div className="animate-spin rounded-full h-8 w-8 sm:h-12 sm:w-12 border-b-2 border-pink-600"></div>
            </div>
          ) : filteredOrders.length === 0 ? (
            <div className="bg-white rounded-lg shadow-md p-8 sm:p-12 text-center">
              <img src={assets.empty_orders} alt="No orders" className="w-20 h-20 sm:w-32 sm:h-32 mx-auto mb-4 opacity-50" />
              <p className="text-gray-500 text-base sm:text-lg">No orders found</p>
              <p className="text-gray-400 text-xs sm:text-sm mt-2">Try adjusting your filters or search term</p>
            </div>
          ) : (
            <div className="space-y-3 sm:space-y-4">
              {filteredOrders.map((order) => (
                <div 
                  key={order._id} 
                  className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition-shadow duration-300"
                >
                  {/* Order Header */}
                  <div className="bg-gradient-to-r from-gray-50 to-gray-100 p-3 sm:p-4 border-b flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2">
                    <div className="flex items-center gap-2 sm:gap-3 w-full sm:w-auto">
                      <div className="bg-pink-100 p-1.5 sm:p-2 rounded-lg flex-shrink-0">
                        <img src={assets.parcel_icon} alt="Parcel" className="w-5 h-5 sm:w-6 sm:h-6" />
                      </div>
                      <div className="flex-1 sm:flex-none">
                        <p className="font-semibold text-gray-900 text-sm sm:text-base">Order #{order._id.slice(-8)}</p>
                        <p className="text-xs text-gray-500">{new Date(order.date).toLocaleString()}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-1.5 sm:gap-2 w-full sm:w-auto justify-start sm:justify-end">
                      {/* Order Type Badge */}
                      {order.orderType && (
                        <span className="px-2 sm:px-3 py-0.5 sm:py-1 rounded-full text-xs font-semibold bg-purple-100 text-purple-800">
                          {order.orderType}
                        </span>
                      )}
                      <span className={`px-2 sm:px-3 py-0.5 sm:py-1 rounded-full text-xs font-semibold ${order.payment ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'}`}>
                        {order.payment ? 'Paid' : 'COD'}
                      </span>
                    </div>
                  </div>

                  {/* Order Details */}
                  <div className="p-3 sm:p-4">
                    <div className="flex flex-col lg:flex-row gap-3 sm:gap-4">
                      {/* Customer Info */}
                      <div className="flex-1">
                        <div className="bg-gray-50 rounded-lg p-2 sm:p-3">
                          <h4 className="font-semibold text-gray-700 text-xs sm:text-sm mb-1.5 sm:mb-2 flex items-center gap-1.5 sm:gap-2">
                            <span className="w-1.5 h-1.5 sm:w-2 sm:h-2 bg-pink-500 rounded-full"></span>
                            Customer Details
                          </h4>
                          <p className="text-xs sm:text-sm font-medium text-gray-800">
                            {order.address.firstName} {order.address.lastName}
                          </p>
                          <p className="text-xs text-gray-600 mt-0.5 sm:mt-1">{order.address.phone}</p>
                          <p className="text-xs text-gray-600 mt-0.5 sm:mt-1 line-clamp-2">
                            {order.address.street}, {order.address.city}, {order.address.state}, {order.address.country} - {order.address.zipcode}
                          </p>
                        </div>
                      </div>

                      {/* Payment Info */}
                      <div className="flex-1">
                        <div className="bg-gray-50 rounded-lg p-2 sm:p-3">
                          <h4 className="font-semibold text-gray-700 text-xs sm:text-sm mb-1.5 sm:mb-2 flex items-center gap-1.5 sm:gap-2">
                            <span className="w-1.5 h-1.5 sm:w-2 sm:h-2 bg-green-500 rounded-full"></span>
                            Payment Details
                          </h4>
                          <p className="text-xs text-gray-600">Method: {order.paymentMethod}</p>
                          <p className="text-xs text-gray-600">Items: {order.items.length}</p>
                          <div className="mt-1 sm:mt-2">
                            <p className="text-sm sm:text-base font-bold text-gray-800">Total: ₹{order.amount + 10}</p>
                            <p className="text-xs text-gray-400">(Including ₹10 shipping)</p>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Items */}
                    <div className="mt-3 sm:mt-4">
                      <h4 className="font-semibold text-gray-700 text-xs sm:text-sm mb-2 sm:mb-3">Order Items</h4>
                      <div className="space-y-2 sm:space-y-3">
                        {order.items.map((item) => (
                          <div key={item._id} className="bg-gray-50 rounded-lg p-2 sm:p-3 flex flex-col sm:flex-row gap-2 sm:gap-3 items-start">
                            <img
                              src={item.image?.[0]}
                              alt={item.name}
                              className="w-12 h-12 sm:w-16 sm:h-16 object-cover rounded-lg shadow-sm flex-shrink-0"
                              onError={(e) => {
                                e.target.src = assets.placeholder_image || ''; // Add a placeholder image if you have one
                              }}
                            />
                            <div className="flex-1 w-full sm:w-auto">
                              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 sm:gap-2">
                                <div className="flex-1">
                                  <p className="font-medium text-gray-800 text-sm sm:text-base line-clamp-2">{item.name}</p>
                                  <div className="flex flex-wrap gap-2 sm:gap-3 text-xs text-gray-600 mt-1">
                                    <span>Qty: {item.quantity}</span>
                                    <span>Size: {item.size}</span>
                                    <span>Price: ₹{item.price}</span>
                                  </div>
                                  {/* Item Status Badge */}
                                  <div className="mt-1">
                                    <span className={`inline-block px-2 py-0.5 rounded-full text-xs font-semibold ${getStatusColor(item.status)}`}>
                                      {item.status}
                                    </span>
                                  </div>
                                </div>
                                
                                {/* Status Selector */}
                                <select
                                  disabled={item.status === "Cancelled" && order.cancelledBy === "USER"}
                                  className={`w-full sm:w-40 px-2 sm:px-3 py-1 sm:py-1.5 border rounded-lg text-xs
                                    ${item.status === "Cancelled" && order.cancelledBy === "USER"
                                      ? "bg-gray-200 cursor-not-allowed"
                                      : "bg-white"}
                                  `}
                                  value={item.status}
                                  onChange={(e) =>
                                    statusHandler(
                                      e,
                                      order._id,
                                      item._id
                                    )
                                  }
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