import React, { useEffect, useState } from "react"
import { Bar, Pie, Line } from "react-chartjs-2"
import {
  Chart as ChartJS,
  ArcElement,
  Tooltip,
  Legend,
  CategoryScale,
  LinearScale,
  BarElement,
  PointElement,
  LineElement,
  Filler,
} from "chart.js"
import axios from 'axios'
import { toast } from 'react-toastify'
import { backendUrl } from '../App'

ChartJS.register(
  ArcElement,
  Tooltip,
  Legend,
  CategoryScale,
  LinearScale,
  BarElement,
  PointElement,
  LineElement,
  Filler
)

const Dashboard = ({ token }) => {
  const [loading, setLoading] = useState(true)
  const [orders, setOrders] = useState([])
  const [products, setProducts] = useState([])
  const [users, setUsers] = useState([])
  const [revenue, setRevenue] = useState({
    parent: 0,
    admin: 0,
    total: 0
  })
  const [orderStats, setOrderStats] = useState({
    total: 0,
    delivered: 0,
    cancelled: 0,
    pending: 0,
    packing: 0,
    shipped: 0,
    outForDelivery: 0
  })
  const [productStats, setProductStats] = useState({
    parentProducts: 0,
    adminProducts: 0,
    total: 0
  })
  const [monthlyRevenue, setMonthlyRevenue] = useState([])

  // Fetch all orders
  const fetchAllOrders = async () => {
    if (!token) return
    try {
      const response = await axios.post(`${backendUrl}/api/order/list`, {}, { headers: { token } })
      if (response.data.success) {
        setOrders(response.data.orders)
        calculateOrderStats(response.data.orders)
        calculateRevenue(response.data.orders)
      }
    } catch (error) {
      console.log(error)
      toast.error(error.message)
    }
  }

  // Fetch all products (you'll need to create this endpoint)
  const fetchAllProducts = async () => {
    if (!token) return
    try {
      // Assuming you have a products list endpoint
      const response = await axios.post(`${backendUrl}/api/product/list`, {}, { headers: { token } })
      if (response.data.success) {
        setProducts(response.data.products)
        calculateProductStats(response.data.products)
      }
    } catch (error) {
      console.log(error)
      // toast.error(error.message)
    }
  }

  // Fetch all users (you'll need to create this endpoint)
  const fetchAllUsers = async () => {
    if (!token) return
    try {
      // Assuming you have a users list endpoint
      const response = await axios.post(`${backendUrl}/api/user/list`, {}, { headers: { token } })
      if (response.data.success) {
        setUsers(response.data.users)
      }
    } catch (error) {
      console.log(error)
      // toast.error(error.message)
    }
  }

  // Calculate order statistics
  const calculateOrderStats = (ordersData) => {
    const stats = {
      total: ordersData.length,
      delivered: ordersData.filter(order => 
        order.items.every(item => item.status === 'Delivered')
      ).length,
      cancelled: ordersData.filter(order =>
        order.items.some(item => item.status === 'Cancelled')
      ).length,
      pending: ordersData.filter(order =>
        order.items.some(item => item.status === 'OrderPlaced')
      ).length,
      packing: ordersData.filter(order =>
        order.items.some(item => item.status === 'Packing')
      ).length,
      shipped: ordersData.filter(order =>
        order.items.some(item => item.status === 'Shipped')
      ).length,
      outForDelivery: ordersData.filter(order =>
        order.items.some(item => item.status === 'OutForDelivery')
      ).length
    }
    setOrderStats(stats)
  }

  // Calculate revenue
  const calculateRevenue = (ordersData) => {
    let parentRevenue = 0
    let adminRevenue = 0
    
    ordersData.forEach(order => {
      order.items.forEach(item => {
        // Assuming you have a way to distinguish parent vs admin products
        // You might need to add a field in your product schema
        if (item.productType === 'parent') {
          parentRevenue += item.price * item.quantity
        } else {
          adminRevenue += item.price * item.quantity
        }
      })
    })

    // Calculate monthly revenue for line chart
    const monthlyData = {}
    ordersData.forEach(order => {
      const date = new Date(order.date)
      const monthYear = `${date.getMonth() + 1}/${date.getFullYear()}`
      if (!monthlyData[monthYear]) {
        monthlyData[monthYear] = 0
      }
      order.items.forEach(item => {
        monthlyData[monthYear] += item.price * item.quantity
      })
    })

    const sortedMonths = Object.keys(monthlyData).sort((a, b) => {
      const [monthA, yearA] = a.split('/')
      const [monthB, yearB] = b.split('/')
      return new Date(yearA, monthA - 1) - new Date(yearB, monthB - 1)
    })

    setMonthlyRevenue({
      labels: sortedMonths,
      data: sortedMonths.map(month => monthlyData[month])
    })

    setRevenue({
      parent: parentRevenue,
      admin: adminRevenue,
      total: parentRevenue + adminRevenue
    })
  }

  // Calculate product statistics
  const calculateProductStats = (productsData) => {
    const parentCount = productsData.filter(p => p.productType === 'parent').length
    const adminCount = productsData.filter(p => p.productType === 'admin').length
    
    setProductStats({
      parentProducts: parentCount,
      adminProducts: adminCount,
      total: productsData.length
    })
  }

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true)
      await Promise.all([
        fetchAllOrders(),
        fetchAllProducts(),
        fetchAllUsers()
      ])
      setLoading(false)
    }
    fetchData()
  }, [token])

  /* ================= TOP SUMMARY DATA ================= */
  const summary = [
    { title: "Total Orders", value: orderStats.total.toLocaleString() },
    { title: "Total Products", value: productStats.total.toLocaleString() },
    { title: "Total Users", value: users.length.toLocaleString() },
    { title: "Total Revenue", value: `₹${revenue.total.toLocaleString()}` }
  ]

  const totalRevenue = revenue.total
  const parentPercent = totalRevenue ? ((revenue.parent / totalRevenue) * 100).toFixed(1) : 0
  const adminPercent = totalRevenue ? ((revenue.admin / totalRevenue) * 100).toFixed(1) : 0

  /* ================= BAR GRAPH ================= */
  const productOrderData = {
    labels: ["Parent Products", "Admin Products"],
    datasets: [
      {
        label: "Products Count",
        data: [productStats.parentProducts, productStats.adminProducts],
        backgroundColor: ["#3b82f6", "#ef4444"],
      },
    ],
  }

  /* ================= PIE GRAPH ================= */
  const orderStatusData = {
    labels: ["Delivered", "Cancelled", "Pending", "Packing", "Shipped", "Out for Delivery"],
    datasets: [
      {
        data: [
          orderStats.delivered,
          orderStats.cancelled,
          orderStats.pending,
          orderStats.packing,
          orderStats.shipped,
          orderStats.outForDelivery
        ],
        backgroundColor: [
          "#22c55e",
          "#ef4444",
          "#f59e0b",
          "#3b82f6",
          "#8b5cf6",
          "#ec4899"
        ],
      },
    ],
  }

  /* ================= LINE GRAPH ================= */
  const revenueLineData = {
    labels: monthlyRevenue.labels || ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
    datasets: [
      {
        label: 'Monthly Revenue',
        data: monthlyRevenue.data || [0, 0, 0, 0, 0, 0],
        borderColor: '#10b981',
        backgroundColor: 'rgba(16, 185, 129, 0.1)',
        tension: 0.4,
        fill: true,
        pointBackgroundColor: '#10b981',
        pointBorderColor: '#fff',
        pointBorderWidth: 2,
        pointRadius: 4,
      },
    ],
  }

  const lineOptions = {
    responsive: true,
    plugins: {
      legend: {
        display: false,
      },
      tooltip: {
        callbacks: {
          label: function(context) {
            let label = context.dataset.label || '';
            if (label) {
              label += ': ';
            }
            if (context.parsed.y !== null) {
              label += new Intl.NumberFormat('en-IN', {
                style: 'currency',
                currency: 'INR',
                minimumFractionDigits: 0,
                maximumFractionDigits: 0,
              }).format(context.parsed.y);
            }
            return label;
          }
        }
      }
    },
    scales: {
      y: {
        beginAtZero: true,
        ticks: {
          callback: function(value, index, values) {
            return '₹' + value.toLocaleString('en-IN');
          }
        }
      }
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-blue-500 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-gray-600">Loading dashboard data...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-8 p-4 sm:p-6 lg:p-8">
      {/* ================= TOP CARDS ================= */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {summary.map((item, index) => (
          <div
            key={index}
            className="bg-white p-6 rounded-xl shadow-lg hover:shadow-xl transition-shadow"
          >
            <p className="text-gray-500 text-sm">{item.title}</p>
            <h2 className="text-2xl font-bold mt-2 text-gray-800">{item.value}</h2>
          </div>
        ))}
      </div>

      {/* ================= REVENUE SPLIT ================= */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        
        <div className="bg-white p-6 rounded-xl shadow-lg hover:shadow-xl transition-shadow">
          <p className="text-gray-500">Parent Products Revenue</p>
          <h2 className="text-2xl font-bold mt-2 text-blue-600">
            ₹{revenue.parent.toLocaleString()}
          </h2>
          <p className="text-sm text-gray-400 mt-1">
            {parentPercent}% of total revenue
          </p>
          <div className="mt-3 w-full bg-gray-200 rounded-full h-2">
            <div 
              className="bg-blue-600 h-2 rounded-full" 
              style={{ width: `${parentPercent}%` }}
            ></div>
          </div>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-lg hover:shadow-xl transition-shadow">
          <p className="text-gray-500">Admin Products Revenue</p>
          <h2 className="text-2xl font-bold mt-2 text-red-600">
            ₹{revenue.admin.toLocaleString()}
          </h2>
          <p className="text-sm text-gray-400 mt-1">
            {adminPercent}% of total revenue
          </p>
          <div className="mt-3 w-full bg-gray-200 rounded-full h-2">
            <div 
              className="bg-red-600 h-2 rounded-full" 
              style={{ width: `${adminPercent}%` }}
            ></div>
          </div>
        </div>

        <div className="bg-gradient-to-r from-green-500 to-green-600 p-6 rounded-xl shadow-lg hover:shadow-xl transition-shadow text-white">
          <p className="opacity-80">Total Revenue</p>
          <h2 className="text-3xl font-bold mt-2">
            ₹{totalRevenue.toLocaleString()}
          </h2>
          <p className="text-sm opacity-80 mt-1">
            100% combined revenue
          </p>
          <div className="mt-3 w-full bg-white bg-opacity-30 rounded-full h-2">
            <div className="bg-white h-2 rounded-full w-full"></div>
          </div>
        </div>

      </div>

      {/* ================= CHARTS ================= */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">

        {/* BAR GRAPH - Products Distribution */}
        <div className="bg-white p-6 rounded-xl shadow-lg">
          <h2 className="text-lg font-semibold mb-4 text-gray-800">
            Products Distribution
          </h2>
          <Bar data={productOrderData} options={{
            responsive: true,
            plugins: {
              legend: {
                display: false
              }
            }
          }} />
          <div className="mt-4 flex justify-center gap-6">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 bg-blue-600 rounded-full"></div>
              <span className="text-sm text-gray-600">Parent Products ({productStats.parentProducts})</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 bg-red-600 rounded-full"></div>
              <span className="text-sm text-gray-600">Admin Products ({productStats.adminProducts})</span>
            </div>
          </div>
        </div>

        {/* PIE GRAPH - Order Status */}
        <div className="bg-white p-6 rounded-xl shadow-lg">
          <h2 className="text-lg font-semibold mb-4 text-gray-800">
            Order Status Distribution
          </h2>
          <div className="max-w-md mx-auto">
            <Pie data={orderStatusData} options={{
              responsive: true,
              plugins: {
                legend: {
                  position: 'bottom',
                  labels: {
                    boxWidth: 12,
                    padding: 15,
                    font: {
                      size: 11
                    }
                  }
                }
              }
            }} />
          </div>
        </div>

        {/* LINE GRAPH - Monthly Revenue Trend */}
        <div className="bg-white p-6 rounded-xl shadow-lg lg:col-span-2">
          <h2 className="text-lg font-semibold mb-4 text-gray-800">
            Monthly Revenue Trend
          </h2>
          <Line data={revenueLineData} options={lineOptions} />
        </div>

      </div>

      {/* ================= RECENT ORDERS TABLE ================= */}
      <div className="bg-white rounded-xl shadow-lg overflow-hidden">
        <div className="px-6 py-4 border-b border-gray-200">
          <h2 className="text-lg font-semibold text-gray-800">Recent Orders</h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left text-gray-600">
            <thead className="text-xs text-gray-700 uppercase bg-gray-50">
              <tr>
                <th className="px-6 py-3">Order ID</th>
                <th className="px-6 py-3">Customer</th>
                <th className="px-6 py-3">Items</th>
                <th className="px-6 py-3">Total</th>
                <th className="px-6 py-3">Status</th>
                <th className="px-6 py-3">Date</th>
              </tr>
            </thead>
            <tbody>
              {orders.slice(0, 5).map((order, index) => {
                const totalItems = order.items.reduce((sum, item) => sum + item.quantity, 0)
                const orderTotal = order.items.reduce((sum, item) => sum + (item.price * item.quantity), 0)
                const mainStatus = order.items[0]?.status || 'OrderPlaced'
                
                return (
                  <tr key={index} className="border-b hover:bg-gray-50">
                    <td className="px-6 py-4 font-medium">#{order._id?.slice(-8)}</td>
                    <td className="px-6 py-4">{order.address?.firstName} {order.address?.lastName}</td>
                    <td className="px-6 py-4">{totalItems} items</td>
                    <td className="px-6 py-4">₹{(orderTotal + 10).toLocaleString()}</td>
                    <td className="px-6 py-4">
                      <span className={`px-2 py-1 rounded-full text-xs font-medium
                        ${mainStatus === 'Delivered' ? 'bg-green-100 text-green-800' : ''}
                        ${mainStatus === 'Cancelled' ? 'bg-red-100 text-red-800' : ''}
                        ${mainStatus === 'Shipped' ? 'bg-blue-100 text-blue-800' : ''}
                        ${mainStatus === 'OutForDelivery' ? 'bg-purple-100 text-purple-800' : ''}
                        ${mainStatus === 'Packing' ? 'bg-yellow-100 text-yellow-800' : ''}
                        ${mainStatus === 'OrderPlaced' ? 'bg-orange-100 text-orange-800' : ''}
                      `}>
                        {mainStatus}
                      </span>
                    </td>
                    <td className="px-6 py-4">{new Date(order.date).toLocaleDateString()}</td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}

export default Dashboard