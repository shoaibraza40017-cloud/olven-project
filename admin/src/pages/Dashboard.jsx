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
  const [timeframe, setTimeframe] = useState('monthly')
  
  // Dashboard data states matching your backend response
  const [stats, setStats] = useState({
    totalOrders: 0,
    totalProducts: 0,
    totalUsers: 0,
    totalRevenue: 0
  })
  
  const [revenue, setRevenue] = useState({
    arifRevenue: 0,
    avishRevenue: 0
  })
  
  const [ordersOverview, setOrdersOverview] = useState({
    arifOrders: 0,
    avishOrders: 0
  })
  
  const [paymentMethods, setPaymentMethods] = useState({
    COD: 0,
    Razorpay: 0
  })
  
  const [statusStats, setStatusStats] = useState({
    OrderPlaced: 0,
    Packing: 0,
    Shipped: 0,
    OutForDelivery: 0,
    Delivered: 0,
    Cancelled: 0
  })
  
  const [recentOrders, setRecentOrders] = useState([])
  
  // Monthly revenue trend data
  const [revenueTrend, setRevenueTrend] = useState({
    labels: [],
    arifData: [],
    avishData: [],
    combinedData: []
  })

  // Fetch dashboard data from correct endpoint
  const fetchDashboardData = async () => {
    if (!token) {
      console.log("No token available")
      setLoading(false)
      return
    }

    try {
      setLoading(true)
      console.log("Fetching dashboard data with token:", token)
      
      // CORRECT ENDPOINT: /api/order/dashboard
      const response = await axios.get(`${backendUrl}/api/order/dashboard`, {
        headers: { token }
      })
      
      console.log("Dashboard API Response:", response.data)
      
      if (response.data.success) {
        const data = response.data
        
        // Set all the data from the API response
        setStats(data.stats || {
          totalOrders: 0,
          totalProducts: 0,
          totalUsers: 0,
          totalRevenue: 0
        })
        
        setRevenue(data.revenue || {
          arifRevenue: 0,
          avishRevenue: 0
        })
        
        setOrdersOverview(data.ordersOverview || {
          arifOrders: 0,
          avishOrders: 0
        })
        
        setPaymentMethods(data.paymentMethods || {
          COD: 0,
          Razorpay: 0
        })
        
        setStatusStats(data.statusStats || {
          OrderPlaced: 0,
          Packing: 0,
          Shipped: 0,
          OutForDelivery: 0,
          Delivered: 0,
          Cancelled: 0
        })
        
        setRecentOrders(data.recentOrders || [])
        
        // Calculate revenue trend from recent orders
        if (data.recentOrders && data.recentOrders.length > 0) {
          calculateRevenueTrend(data.recentOrders)
        }
      } else {
        toast.error(response.data.message || "Failed to fetch dashboard data")
      }
    } catch (error) {
      console.error("Error fetching dashboard data:", error)
      toast.error("Failed to fetch dashboard data")
    } finally {
      setLoading(false)
    }
  }

  // Calculate revenue trend based on selected timeframe
  const calculateRevenueTrend = (orders) => {
    const trendData = {}
    
    orders.forEach(order => {
      const date = new Date(order.date)
      let label
      
      switch(timeframe) {
        case 'daily':
          label = date.toLocaleDateString('en-IN', { day: '2-digit', month: 'short' })
          break
        case 'weekly':
          const weekNumber = Math.ceil(date.getDate() / 7)
          label = `Week ${weekNumber}, ${date.toLocaleDateString('en-IN', { month: 'short' })}`
          break
        case 'monthly':
          label = date.toLocaleDateString('en-IN', { month: 'short', year: '2-digit' })
          break
        case 'yearly':
          label = date.getFullYear().toString()
          break
        default:
          label = date.toLocaleDateString('en-IN', { month: 'short', year: '2-digit' })
      }
      
      if (!trendData[label]) {
        trendData[label] = { arif: 0, avish: 0, total: 0 }
      }
      
      const orderTotal = order.amount || 0
      trendData[label].total += orderTotal
      
      // Determine if order is Arif or Avish based on items
      let isAvish = false
      for (const item of order.items) {
        if (item.accessories === "Accessories") {
          isAvish = true
          break
        }
      }
      
      if (isAvish) {
        trendData[label].avish += orderTotal
      } else {
        trendData[label].arif += orderTotal
      }
    })

    // Sort by date
    const sortedLabels = Object.keys(trendData).sort((a, b) => {
      if (timeframe === 'yearly') {
        return parseInt(a) - parseInt(b)
      }
      return new Date(a) - new Date(b)
    })

    setRevenueTrend({
      labels: sortedLabels.length ? sortedLabels : ['No Data'],
      arifData: sortedLabels.map(label => trendData[label]?.arif || 0),
      avishData: sortedLabels.map(label => trendData[label]?.avish || 0),
      combinedData: sortedLabels.map(label => trendData[label]?.total || 0)
    })
  }

  useEffect(() => {
    fetchDashboardData()
  }, [token])

  // Recalculate trend when timeframe changes
  useEffect(() => {
    if (recentOrders.length > 0) {
      calculateRevenueTrend(recentOrders)
    }
  }, [timeframe])

  // Summary cards data
  const summary = [
    { 
      title: "Total Orders", 
      value: stats.totalOrders.toLocaleString(),
      bg: "from-blue-500 to-blue-600"
    },
    { 
      title: "Total Products", 
      value: stats.totalProducts.toLocaleString(),
      bg: "from-green-500 to-green-600"
    },
    { 
      title: "Total Users", 
      value: stats.totalUsers.toLocaleString(),
      bg: "from-purple-500 to-purple-600"
    },
    { 
      title: "Total Revenue", 
      value: `₹${stats.totalRevenue.toLocaleString()}`,
      bg: "from-orange-500 to-orange-600"
    }
  ]

  // Revenue percentages
  const totalRevenue = revenue.arifRevenue + revenue.avishRevenue || stats.totalRevenue
  const arifPercent = totalRevenue ? ((revenue.arifRevenue / totalRevenue) * 100).toFixed(1) : 0
  const avishPercent = totalRevenue ? ((revenue.avishRevenue / totalRevenue) * 100).toFixed(1) : 0

  // Bar chart data - Orders Distribution by Type
  const ordersDistributionData = {
    labels: ["Arif Products", "Avish Products"],
    datasets: [
      {
        label: "Orders Count",
        data: [ordersOverview.arifOrders, ordersOverview.avishOrders],
        backgroundColor: ["#f97366", "#8b54f6"],
        borderRadius: 8,
      },
    ],
  }

  // Pie chart data - Order Status Distribution
  const orderStatusData = {
    labels: ["Order Placed", "Packing", "Shipped", "Out for Delivery", "Delivered", "Cancelled"],
    datasets: [
      {
        data: [
          statusStats.OrderPlaced,
          statusStats.Packing,
          statusStats.Shipped,
          statusStats.OutForDelivery,
          statusStats.Delivered,
          statusStats.Cancelled
        ],
        backgroundColor: [
          "#f97316",
          "#3b82f6",
          "#8b5cf6",
          "#ec4899",
          "#22c55e",
          "#ef4444"
        ],
        borderWidth: 0,
      },
    ],
  }

  // Pie chart data - Payment Methods
  const paymentMethodData = {
    labels: ["COD", "Razorpay"],
    datasets: [
      {
        data: [paymentMethods.COD, paymentMethods.Razorpay],
        backgroundColor: ["#f59e0b", "#3b82f6"],
        borderWidth: 0,
      },
    ],
  }

  // Stacked bar chart - Orders by Type (simplified since we don't have detailed breakdown)
  const ordersByTypeData = {
    labels: ["Arif Products", "Avish Products"],
    datasets: [
      {
        label: 'Total Orders',
        data: [ordersOverview.arifOrders, ordersOverview.avishOrders],
        backgroundColor: ['#f97316', '#8b5cf6'],
      }
    ],
  }

  // Line chart data - Revenue Trend
  const revenueLineData = {
    labels: revenueTrend.labels,
    datasets: [
      {
        label: 'Arif Products',
        data: revenueTrend.arifData,
        borderColor: '#f97316',
        backgroundColor: 'rgba(249, 115, 22, 0.1)',
        tension: 0.4,
        fill: false,
        pointBackgroundColor: '#f97316',
        pointBorderColor: '#fff',
        pointBorderWidth: 2,
        pointRadius: 4,
      },
      {
        label: 'Avish Products',
        data: revenueTrend.avishData,
        borderColor: '#8b5cf6',
        backgroundColor: 'rgba(139, 92, 246, 0.1)',
        tension: 0.4,
        fill: false,
        pointBackgroundColor: '#8b5cf6',
        pointBorderColor: '#fff',
        pointBorderWidth: 2,
        pointRadius: 4,
      }
    ],
  }

  const lineOptions = {
    responsive: true,
    interaction: {
      mode: 'index',
      intersect: false,
    },
    plugins: {
      legend: {
        position: 'top',
        labels: {
          usePointStyle: true,
          boxWidth: 6,
        }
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
          callback: function(value) {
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
          <div className="w-16 h-16 border-4 border-orange-500 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-gray-600">Loading dashboard data...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-6 p-4 sm:p-6 lg:p-8 bg-gray-50 min-h-screen">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-gray-900">Dashboard Overview</h1>
          <p className="text-gray-600 mt-1">Track your Arif Products and Avish Products performance</p>
        </div>
        
        {/* Timeframe Selector */}
        <select
          value={timeframe}
          onChange={(e) => setTimeframe(e.target.value)}
          className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500 text-sm bg-white"
        >
          <option value="daily">Daily</option>
          <option value="weekly">Weekly</option>
          <option value="monthly">Monthly</option>
          <option value="yearly">Yearly</option>
        </select>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {summary.map((item, index) => (
          <div
            key={index}
            className={`bg-gradient-to-r ${item.bg} p-6 rounded-xl shadow-lg hover:shadow-xl transition-all transform hover:-translate-y-1`}
          >
            <p className="text-white text-opacity-80 text-sm">{item.title}</p>
            <h2 className="text-2xl font-bold mt-2 text-white">{item.value}</h2>
          </div>
        ))}
      </div>

      {/* Revenue Split Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {/* Arif Products Revenue */}
        <div className="bg-white p-6 rounded-xl shadow-lg border-l-4 border-orange-500">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-500 text-sm">Arif Products Revenue</p>
              <h2 className="text-2xl font-bold mt-2 text-orange-600">
                ₹{(revenue.arifRevenue || 0).toLocaleString()}
              </h2>
            </div>
            <div className="w-12 h-12 bg-orange-100 rounded-full flex items-center justify-center">
              <span className="text-orange-600 font-bold text-lg">A</span>
            </div>
          </div>
          <div className="mt-4">
            <div className="flex justify-between text-sm mb-1">
              <span className="text-gray-600">Share of total</span>
              <span className="font-semibold text-orange-600">{arifPercent}%</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div 
                className="bg-orange-500 h-2 rounded-full" 
                style={{ width: `${arifPercent}%` }}
              ></div>
            </div>
          </div>
        </div>

        {/* Avish Products Revenue */}
        <div className="bg-white p-6 rounded-xl shadow-lg border-l-4 border-purple-500">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-500 text-sm">Avish Products Revenue</p>
              <h2 className="text-2xl font-bold mt-2 text-purple-600">
                ₹{(revenue.avishRevenue || 0).toLocaleString()}
              </h2>
            </div>
            <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center">
              <span className="text-purple-600 font-bold text-lg">AV</span>
            </div>
          </div>
          <div className="mt-4">
            <div className="flex justify-between text-sm mb-1">
              <span className="text-gray-600">Share of total</span>
              <span className="font-semibold text-purple-600">{avishPercent}%</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div 
                className="bg-purple-500 h-2 rounded-full" 
                style={{ width: `${avishPercent}%` }}
              ></div>
            </div>
          </div>
        </div>

        {/* Total Revenue */}
        <div className="bg-gradient-to-r from-green-500 to-green-600 p-6 rounded-xl shadow-lg">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-white text-opacity-80 text-sm">Total Revenue</p>
              <h2 className="text-2xl font-bold mt-2 text-white">
                ₹{(totalRevenue || 0).toLocaleString()}
              </h2>
            </div>
            <div className="w-12 h-12 bg-white bg-opacity-20 rounded-full flex items-center justify-center">
              <span className="text-white font-bold text-lg">₹</span>
            </div>
          </div>
          <div className="mt-4">
            <div className="flex justify-between text-sm mb-1">
              <span className="text-white text-opacity-80">Combined total</span>
              <span className="text-white font-semibold">100%</span>
            </div>
            <div className="w-full bg-white bg-opacity-30 rounded-full h-2">
              <div className="bg-white h-2 rounded-full w-full"></div>
            </div>
          </div>
        </div>
      </div>

      {/* Order Type Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Arif Products Stats */}
        <div className="bg-white p-6 rounded-xl shadow-lg">
          <h3 className="text-lg font-semibold text-gray-800 mb-4 flex items-center gap-2">
            <span className="w-3 h-3 bg-orange-500 rounded-full"></span>
            Arif Products Overview
          </h3>
          <div className="grid grid-cols-2 gap-4">
            <div className="text-center p-3 bg-orange-50 rounded-lg">
              <p className="text-2xl font-bold text-orange-600">{ordersOverview.arifOrders || 0}</p>
              <p className="text-xs text-gray-600">Total Orders</p>
            </div>
            <div className="text-center p-3 bg-green-50 rounded-lg">
              <p className="text-2xl font-bold text-green-600">{statusStats.Delivered || 0}</p>
              <p className="text-xs text-gray-600">Delivered</p>
            </div>
            <div className="text-center p-3 bg-yellow-50 rounded-lg">
              <p className="text-2xl font-bold text-yellow-600">{statusStats.OrderPlaced || 0}</p>
              <p className="text-xs text-gray-600">Pending</p>
            </div>
            <div className="text-center p-3 bg-red-50 rounded-lg">
              <p className="text-2xl font-bold text-red-600">{statusStats.Cancelled || 0}</p>
              <p className="text-xs text-gray-600">Cancelled</p>
            </div>
          </div>
        </div>

        {/* Avish Products Stats */}
        <div className="bg-white p-6 rounded-xl shadow-lg">
          <h3 className="text-lg font-semibold text-gray-800 mb-4 flex items-center gap-2">
            <span className="w-3 h-3 bg-purple-500 rounded-full"></span>
            Avish Products Overview
          </h3>
          <div className="grid grid-cols-2 gap-4">
            <div className="text-center p-3 bg-purple-50 rounded-lg">
              <p className="text-2xl font-bold text-purple-600">{ordersOverview.avishOrders || 0}</p>
              <p className="text-xs text-gray-600">Total Orders</p>
            </div>
            <div className="text-center p-3 bg-green-50 rounded-lg">
              <p className="text-2xl font-bold text-green-600">{statusStats.Delivered || 0}</p>
              <p className="text-xs text-gray-600">Delivered</p>
            </div>
            <div className="text-center p-3 bg-yellow-50 rounded-lg">
              <p className="text-2xl font-bold text-yellow-600">{statusStats.OrderPlaced || 0}</p>
              <p className="text-xs text-gray-600">Pending</p>
            </div>
            <div className="text-center p-3 bg-red-50 rounded-lg">
              <p className="text-2xl font-bold text-red-600">{statusStats.Cancelled || 0}</p>
              <p className="text-xs text-gray-600">Cancelled</p>
            </div>
          </div>
        </div>
      </div>

      {/* Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {/* Bar Chart - Orders Distribution */}
        <div className="bg-white p-6 rounded-xl shadow-lg">
          <h2 className="text-lg font-semibold mb-4 text-gray-800">
            Orders Distribution by Type
          </h2>
          <Bar 
            data={ordersDistributionData} 
            options={{
              responsive: true,
              plugins: {
                legend: {
                  display: false
                }
              },
              scales: {
                y: {
                  beginAtZero: true,
                  ticks: {
                    stepSize: 1
                  }
                }
              }
            }} 
          />
          <div className="mt-4 flex justify-center gap-6">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 bg-orange-500 rounded-full"></div>
              <span className="text-sm text-gray-600">
                Arif Products ({ordersOverview.arifOrders || 0})
              </span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 bg-purple-500 rounded-full"></div>
              <span className="text-sm text-gray-600">
                Avish Products ({ordersOverview.avishOrders || 0})
              </span>
            </div>
          </div>
        </div>

        {/* Pie Chart - Payment Methods */}
        <div className="bg-white p-6 rounded-xl shadow-lg">
          <h2 className="text-lg font-semibold mb-4 text-gray-800">
            Payment Methods
          </h2>
          <div className="max-w-md mx-auto">
            <Pie 
              data={paymentMethodData} 
              options={{
                responsive: true,
                plugins: {
                  legend: {
                    position: 'bottom',
                  }
                }
              }} 
            />
          </div>
        </div>

        {/* Pie Chart - Order Status */}
        <div className="bg-white p-6 rounded-xl shadow-lg">
          <h2 className="text-lg font-semibold mb-4 text-gray-800">
            Order Status Distribution
          </h2>
          <div className="max-w-md mx-auto">
            <Pie 
              data={orderStatusData} 
              options={{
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
              }} 
            />
          </div>
        </div>

        {/* Bar Chart - Orders by Type (Simple) */}
        <div className="bg-white p-6 rounded-xl shadow-lg">
          <h2 className="text-lg font-semibold mb-4 text-gray-800">
            Orders by Product Type
          </h2>
          <Bar 
            data={ordersByTypeData} 
            options={{
              responsive: true,
              plugins: {
                legend: {
                  display: false
                }
              },
              scales: {
                y: {
                  beginAtZero: true,
                  ticks: {
                    stepSize: 1
                  }
                }
              }
            }} 
          />
        </div>

        {/* Line Chart - Revenue Trend */}
        <div className="bg-white p-6 rounded-xl shadow-lg lg:col-span-2">
          <h2 className="text-lg font-semibold mb-4 text-gray-800">
            Revenue Trend ({timeframe.charAt(0).toUpperCase() + timeframe.slice(1)})
          </h2>
          {revenueTrend.labels[0] === 'No Data' ? (
            <div className="h-64 flex items-center justify-center text-gray-500">
              No revenue data available for this timeframe
            </div>
          ) : (
            <Line data={revenueLineData} options={lineOptions} />
          )}
        </div>
      </div>

      {/* Recent Orders Table */}
      <div className="bg-white rounded-xl shadow-lg overflow-hidden">
        <div className="px-6 py-4 border-b border-gray-200 flex justify-between items-center">
          <h2 className="text-lg font-semibold text-gray-800">Recent Orders</h2>
          <div className="flex gap-2">
            <span className="px-3 py-1 bg-orange-100 text-orange-800 text-xs rounded-full">Arif Products</span>
            <span className="px-3 py-1 bg-purple-100 text-purple-800 text-xs rounded-full">Avish Products</span>
          </div>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left text-gray-600">
            <thead className="text-xs text-gray-700 uppercase bg-gray-50">
              <tr>
                <th className="px-6 py-3">Order ID</th>
                <th className="px-6 py-3">Type</th>
                <th className="px-6 py-3">Customer</th>
                <th className="px-6 py-3">Items</th>
                <th className="px-6 py-3">Total</th>
                <th className="px-6 py-3">Payment</th>
                <th className="px-6 py-3">Status</th>
                <th className="px-6 py-3">Date</th>
              </tr>
            </thead>
            <tbody>
              {recentOrders.slice(0, 8).map((order) => {
                const totalItems = order.items?.reduce((sum, item) => sum + item.quantity, 0) || 0
                const orderTotal = order.amount || 0
                const mainStatus = order.items?.[0]?.status || 'OrderPlaced'
                
                // Determine if order is Avish
                let isAvish = false
                for (const item of order.items) {
                  if (item.accessories === "Accessories") {
                    isAvish = true
                    break
                  }
                }
                
                return (
                  <tr key={order._id} className="border-b hover:bg-gray-50">
                    <td className="px-6 py-4 font-mono text-xs">#{order._id?.slice(-8)}</td>
                    <td className="px-6 py-4">
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                        isAvish ? 'bg-purple-100 text-purple-800' : 'bg-orange-100 text-orange-800'
                      }`}>
                        {isAvish ? 'Avish' : 'Arif'}
                      </span>
                    </td>
                    <td className="px-6 py-4">{order.address?.firstName} {order.address?.lastName}</td>
                    <td className="px-6 py-4">{totalItems} items</td>
                    <td className="px-6 py-4 font-medium">₹{(orderTotal + (orderTotal > 0 ? 41 : 0)).toLocaleString()}</td>
                    <td className="px-6 py-4">
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                        order.payment ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'
                      }`}>
                        {order.payment ? 'Paid' : 'COD'}
                      </span>
                    </td>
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
                    <td className="px-6 py-4 text-xs text-gray-500">
                      {new Date(order.date).toLocaleDateString()}
                    </td>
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