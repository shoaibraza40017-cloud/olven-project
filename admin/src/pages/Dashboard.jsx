import React, { useEffect, useState } from "react"
import axios from "axios"
import { Bar, Pie } from "react-chartjs-2"
import {
  Chart as ChartJS,
  ArcElement,
  Tooltip,
  Legend,
  CategoryScale,
  LinearScale,
  BarElement,
} from "chart.js"

ChartJS.register(ArcElement, Tooltip, Legend, CategoryScale, LinearScale, BarElement)

// 🔥 CHANGE THIS IF NEEDED
const backend = "http://localhost:5000/api"

export default function Dashboard({ token }) {
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState("")
  
  const [data, setData] = useState({
    orders: [],
    products: [],
    users: [],
    coupons: [],
    reviews: [],
    media: [],
    bannersArif: [],
    bannersAvish: [],
  })

  useEffect(() => {
    fetchAll()
  }, [])

  const api = axios.create({
    baseURL: backend,
    headers: { token }
  })

  const fetchAll = async () => {
    try {
      setLoading(true)
      setError("")

      const [
        ordersRes,
        productsRes,
        usersRes,
        couponsRes,
        reviewsRes,
        mediaRes,
        arifBannerRes,
        avishBannerRes,
      ] = await Promise.all([
        api.post("/order/list"),
        api.get("/product/list"),
        api.get("/user/all"),
        // api.get("/coupons/all"),
        api.get("/reviews"),
        api.get("/media"),
        api.get("/arif/hero/arif"),
        // api.get("/avish/hero/avish"),
      ])

      setData({
        orders: ordersRes?.data?.orders || [],
        products: productsRes?.data?.products || [],
        users: usersRes?.data?.users || [],
        coupons: couponsRes?.data?.coupons || [],
        reviews: reviewsRes?.data || [],
        media: mediaRes?.data?.data || [],
        bannersArif: arifBannerRes?.data?.heroes || [],
        bannersAvish: avishBannerRes?.data?.heroes || [],
      })

    } catch (err) {
      console.error(err)
      setError("Dashboard load failed")
    } finally {
      setLoading(false)
    }
  }

  /* =========================
      SAFE CALCULATIONS
  ========================== */

  const totalOrders = data.orders.length
  const totalUsers = data.users.length
  const totalProducts = data.products.length
  const totalCoupons = data.coupons.length

  const activeCoupons = data.coupons.filter(c => c?.isActive).length
  const expiredCoupons = totalCoupons - activeCoupons

  const reviewCount = data.reviews.length
  const mediaCount = data.media.length

  const arifBannerCount = data.bannersArif.length
  const avishBannerCount = data.bannersAvish.length

  let arifOrders = 0
  let avishOrders = 0
  let totalRevenue = 0
  let arifRevenue = 0
  let avishRevenue = 0
  let cancelled = 0
  let placed = 0
  let delivered = 0

  data.orders.forEach(order => {
    const amount = order?.amount || 0
    totalRevenue += amount

    // 🔥 FIXED: Using orderType field instead of items[0].accessories
    const orderType = order?.orderType || ""
    
    if (orderType === "Avish Orders") {
      avishOrders++
      avishRevenue += amount
    } else if (orderType === "Arif Orders") {
      arifOrders++
      arifRevenue += amount
    } else {
      // Fallback logic if orderType is missing
      let isAvish = false
      order?.items?.forEach(item => {
        if (item?.accessories === "Clothing") {
          isAvish = true
        }
      })
      
      if (isAvish) {
        avishOrders++
        avishRevenue += amount
      } else {
        arifOrders++
        arifRevenue += amount
      }
    }

    // Status calculation
    const status = order?.items?.[0]?.status
    if (status === "Cancelled") cancelled++
    else if (status === "Delivered") delivered++
    else placed++
  })

  /* =========================
      CHARTS
  ========================== */

  const orderChart = {
    labels: ["Arif", "Avish"],
    datasets: [
      {
        label: "Orders",
        data: [arifOrders, avishOrders],
        backgroundColor: ["#ef4444", "#6366f1"],
        borderRadius: 8,
      },
    ],
  }

  const revenueChart = {
    labels: ["Arif", "Avish"],
    datasets: [
      {
        label: "Revenue (₹)",
        data: [arifRevenue, avishRevenue],
        backgroundColor: ["#ef4444", "#6366f1"],
        borderRadius: 8,
      },
    ],
  }

  const statusChart = {
    labels: ["Placed", "Delivered", "Cancelled"],
    datasets: [
      {
        data: [placed, delivered, cancelled],
        backgroundColor: ["#facc15", "#22c55e", "#ef4444"],
        borderWidth: 0,
      },
    ],
  }

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: true,
    plugins: {
      legend: {
        position: 'bottom',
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
      <div className="h-screen flex items-center justify-center text-red-500">
        {error}
      </div>
    )
  }

  /* =========================
      MAIN UI
  ========================== */

  return (
    <div className="p-6 bg-gray-50 min-h-screen space-y-6">

      <h1 className="text-3xl font-bold">Dashboard</h1>

      {/* TOP STATS */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <Card title="Total Orders" value={totalOrders} />
        <Card title="Total Revenue" value={`₹${totalRevenue.toLocaleString()}`} />
        <Card title="Total Users" value={totalUsers} />
        <Card title="Total Products" value={totalProducts} />
      </div>

      {/* ARIF vs AVISH - Orders */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <Card title="Arif Orders" value={arifOrders} />
        <Card title="Avish Orders" value={avishOrders} />
        <Card title="Arif Revenue" value={`₹${arifRevenue.toLocaleString()}`} />
        <Card title="Avish Revenue" value={`₹${avishRevenue.toLocaleString()}`} />
      </div>

      {/* COUPONS */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <Card title="Total Coupons" value={totalCoupons} />
        <Card title="Active Coupons" value={activeCoupons} />
        <Card title="Expired Coupons" value={expiredCoupons} />
        <Card title="Coupon Usage" value="--" />
      </div>

      {/* MEDIA & BANNERS */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <Card title="Total Reviews" value={reviewCount} />
        <Card title="Media Uploads" value={mediaCount} />
        <Card title="Arif Banners" value={arifBannerCount} />
        <Card title="Avish Banners" value={avishBannerCount} />
      </div>

      {/* CHARTS */}
      <div className="grid md:grid-cols-2 gap-6">

        <div className="bg-white p-5 rounded-xl shadow">
          <h2 className="font-semibold mb-3">Orders Split (Arif vs Avish)</h2>
          <Bar data={orderChart} options={chartOptions} />
        </div>

        <div className="bg-white p-5 rounded-xl shadow">
          <h2 className="font-semibold mb-3">Revenue Split (Arif vs Avish)</h2>
          <Bar data={revenueChart} options={chartOptions} />
        </div>

        <div className="bg-white p-5 rounded-xl shadow">
          <h2 className="font-semibold mb-3">Order Status Distribution</h2>
          <Pie data={statusChart} options={chartOptions} />
        </div>

      </div>
    </div>
  )
}

/* CARD COMPONENT */
const Card = ({ title, value }) => (
  <div className="bg-white p-4 rounded-xl shadow text-center hover:shadow-lg transition">
    <p className="text-gray-500 text-sm">{title}</p>
    <h2 className="text-2xl font-bold mt-1">{value}</h2>
  </div>
)