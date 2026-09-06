import React, { useEffect, useState } from "react"
import axios from "axios"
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
} from "chart.js"

ChartJS.register(
  ArcElement,
  Tooltip,
  Legend,
  CategoryScale,
  LinearScale,
  BarElement,
  PointElement,
  LineElement
)

// 🔥 CHANGE THIS IF NEEDED
const backend = "https://dudedice-new-backend.vercel.app"

// 🔥 CHANGE THIS IF your dashboard stats route is different.
// This assumes it's mounted as: router.get("/dashboard-stats", adminAuth, dashboardStats)
// inside your order router, i.e. exposed at /api/order/dashboard-stats
const DASHBOARD_STATS_ENDPOINT = "api/order/dashboard"

export default function Dashboard({ token }) {
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState("")

  const [stats, setStats] = useState({
    totalOrders: 0,
    totalProducts: 0,
    totalUsers: 0,
    totalRevenue: 0,
    codRevenue: 0,
    onlineRevenue: 0,
  })
  const [paymentMethods, setPaymentMethods] = useState({ COD: 0, Razorpay: 0 })
  const [statusStats, setStatusStats] = useState({
    OrderPlaced: 0,
    Packing: 0,
    Shipped: 0,
    OutForDelivery: 0,
    Delivered: 0,
    Cancelled: 0,
  })
  const [revenueTrend, setRevenueTrend] = useState([])
  const [lowStockProducts, setLowStockProducts] = useState([])
  const [recentOrders, setRecentOrders] = useState([])

  const api = axios.create({
    baseURL: backend,
    headers: { token },
  })

  useEffect(() => {
    fetchDashboard()
  }, [])

  const fetchDashboard = async () => {
    try {
      setLoading(true)
      setError("")

      const res = await api.get(DASHBOARD_STATS_ENDPOINT)

      if (!res?.data?.success) {
        throw new Error(res?.data?.message || "Failed to load dashboard")
      }

      const d = res.data

      setStats(d.stats || {})
      setPaymentMethods(d.paymentMethods || { COD: 0, Razorpay: 0 })
      setStatusStats(
        d.statusStats || {
          OrderPlaced: 0,
          Packing: 0,
          Shipped: 0,
          OutForDelivery: 0,
          Delivered: 0,
          Cancelled: 0,
        }
      )
      setRevenueTrend(d.revenueTrend || [])
      setLowStockProducts(d.lowStockProducts || [])
      setRecentOrders(d.recentOrders || [])
    } catch (err) {
      console.error(err)
      setError(err?.response?.data?.message || err.message || "Dashboard load failed")
    } finally {
      setLoading(false)
    }
  }

  /* =========================
      CHARTS
  ========================== */

  const paymentChart = {
    labels: ["COD", "Razorpay"],
    datasets: [
      {
        label: "Orders",
        data: [paymentMethods.COD || 0, paymentMethods.Razorpay || 0],
        backgroundColor: ["#f97316", "#6366f1"],
        borderRadius: 8,
      },
    ],
  }

  const statusLabels = Object.keys(statusStats)
  const statusChart = {
    labels: statusLabels,
    datasets: [
      {
        data: statusLabels.map((k) => statusStats[k]),
        backgroundColor: [
          "#facc15",
          "#38bdf8",
          "#a78bfa",
          "#fb923c",
          "#22c55e",
          "#ef4444",
        ],
        borderWidth: 0,
      },
    ],
  }

  const revenueTrendChart = {
    labels: revenueTrend.map((r) => r.date?.slice(5)), // MM-DD
    datasets: [
      {
        label: "Revenue (₹)",
        data: revenueTrend.map((r) => r.revenue),
        borderColor: "#6366f1",
        backgroundColor: "rgba(99,102,241,0.15)",
        fill: true,
        tension: 0.35,
      },
    ],
  }

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: true,
    plugins: {
      legend: {
        position: "bottom",
      },
    },
  }

  /* =========================
      UI STATES
  ========================== */

  if (loading) {
    return (
      <div className="h-screen flex items-center justify-center">
        <div className="text-lg font-semibold">Loading Dashboard...</div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="h-screen flex flex-col items-center justify-center gap-4 text-red-500">
        <p>{error}</p>
        <button
          onClick={fetchDashboard}
          className="px-4 py-2 bg-gray-900 text-white rounded-lg text-sm"
        >
          Retry
        </button>
      </div>
    )
  }

  /* =========================
      MAIN UI
  ========================== */

  return (
    <div className="p-6 bg-gray-50 min-h-screen space-y-6">

      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold">Dashboard</h1>
        <button
          onClick={fetchDashboard}
          className="px-4 py-2 bg-white shadow rounded-lg text-sm hover:shadow-md transition"
        >
          Refresh
        </button>
      </div>

      {/* TOP STATS */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <Card title="Total Orders" value={stats.totalOrders} />
        <Card title="Total Revenue" value={`₹${(stats.totalRevenue || 0).toLocaleString()}`} />
        <Card title="Total Users" value={stats.totalUsers} />
        <Card title="Total Products" value={stats.totalProducts} />
      </div>

      {/* PAYMENT SPLIT */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <Card title="COD Orders" value={paymentMethods.COD} />
        <Card title="Razorpay Orders" value={paymentMethods.Razorpay} />
        <Card title="COD Revenue" value={`₹${(stats.codRevenue || 0).toLocaleString()}`} />
        <Card title="Online Revenue" value={`₹${(stats.onlineRevenue || 0).toLocaleString()}`} />
      </div>

      {/* CHARTS */}
      <div className="grid md:grid-cols-2 gap-6">

        <div className="bg-white p-5 rounded-xl shadow">
          <h2 className="font-semibold mb-3">Payment Method Split</h2>
          <Bar data={paymentChart} options={chartOptions} />
        </div>

        <div className="bg-white p-5 rounded-xl shadow">
          <h2 className="font-semibold mb-3">Order Status Distribution</h2>
          <Pie data={statusChart} options={chartOptions} />
        </div>

        <div className="bg-white p-5 rounded-xl shadow md:col-span-2">
          <h2 className="font-semibold mb-3">Revenue Trend (Last 7 Days)</h2>
          <Line data={revenueTrendChart} options={chartOptions} />
        </div>

      </div>

      {/* LOW STOCK + RECENT ORDERS */}
      <div className="grid md:grid-cols-2 gap-6">

        <div className="bg-white p-5 rounded-xl shadow">
          <h2 className="font-semibold mb-3">Low Stock Products</h2>
          {lowStockProducts.length === 0 ? (
            <p className="text-sm text-gray-400">No low stock products 🎉</p>
          ) : (
            <ul className="divide-y">
              {lowStockProducts.map((p) => (
                <li key={p._id} className="py-2 flex items-center justify-between text-sm">
                  <div className="flex items-center gap-3">
                    {p.image && (
                      <img
                        src={Array.isArray(p.image) ? p.image[0] : p.image}
                        alt={p.name}
                        className="w-8 h-8 rounded object-cover"
                      />
                    )}
                    <span>{p.name}</span>
                  </div>
                  <span className="font-semibold text-red-500">{p.availableQuantity} left</span>
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className="bg-white p-5 rounded-xl shadow">
          <h2 className="font-semibold mb-3">Recent Orders</h2>
          {recentOrders.length === 0 ? (
            <p className="text-sm text-gray-400">No orders yet</p>
          ) : (
            <ul className="divide-y">
              {recentOrders.map((o) => (
                <li key={o._id} className="py-2 flex items-center justify-between text-sm">
                  <div>
                    <p className="font-medium">{o.firstItemName || "Order"}</p>
                    <p className="text-gray-400 text-xs">
                      {o.itemsCount} item{o.itemsCount > 1 ? "s" : ""} · {o.paymentMethod}
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="font-semibold">₹{o.amount?.toLocaleString()}</p>
                    <StatusBadge status={o.status} />
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

      </div>
    </div>
  )
}

/* CARD COMPONENT */
const Card = ({ title, value }) => (
  <div className="bg-white p-4 rounded-xl shadow text-center hover:shadow-lg transition">
    <p className="text-gray-500 text-sm">{title}</p>
    <h2 className="text-2xl font-bold mt-1">{value ?? "--"}</h2>
  </div>
)

/* STATUS BADGE */
const statusColors = {
  OrderPlaced: "bg-yellow-100 text-yellow-700",
  Packing: "bg-sky-100 text-sky-700",
  Shipped: "bg-purple-100 text-purple-700",
  OutForDelivery: "bg-orange-100 text-orange-700",
  Delivered: "bg-green-100 text-green-700",
  Cancelled: "bg-red-100 text-red-700",
}

const StatusBadge = ({ status }) => (
  <span
    className={`text-xs px-2 py-0.5 rounded-full ${
      statusColors[status] || "bg-gray-100 text-gray-600"
    }`}
  >
    {status}
  </span>
)