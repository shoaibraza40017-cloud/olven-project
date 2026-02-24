import React from "react"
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

ChartJS.register(
  ArcElement,
  Tooltip,
  Legend,
  CategoryScale,
  LinearScale,
  BarElement
)

const Dashboard = () => {

  /* ================= TOP SUMMARY DATA ================= */
  const summary = [
    { title: "Total Orders", value: "1,540" },
    { title: "Total Products", value: "320" },
    { title: "Total Users", value: "1,120" },
    { title: "Total Revenue", value: "₹12,80,000" }
  ]

  /* ================= REVENUE DATA ================= */
  const revenue = {
    parent: 820000,
    admin: 460000
  }

  const totalRevenue = revenue.parent + revenue.admin
  const parentPercent = ((revenue.parent / totalRevenue) * 100).toFixed(1)
  const adminPercent = ((revenue.admin / totalRevenue) * 100).toFixed(1)

  /* ================= BAR GRAPH ================= */
  const productOrderData = {
    labels: ["Parent Products", "Admin Products"],
    datasets: [
      {
        label: "Orders",
        data: [980, 560],
        backgroundColor: ["#3b82f6", "#ef4444"],
      },
    ],
  }

  /* ================= PIE GRAPH ================= */
  const orderStatusData = {
    labels: ["Delivered Orders", "Cancelled Orders"],
    datasets: [
      {
        data: [1240, 300],
        backgroundColor: ["#22c55e", "#ef4444"],
      },
    ],
  }

  return (
    <div className="space-y-8">

      {/* ================= TOP CARDS ================= */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {summary.map((item, index) => (
          <div
            key={index}
            className="bg-white p-6 rounded-xl shadow"
          >
            <p className="text-gray-500 text-sm">{item.title}</p>
            <h2 className="text-2xl font-bold mt-2">{item.value}</h2>
          </div>
        ))}
      </div>

      {/* ================= REVENUE SPLIT ================= */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        
        <div className="bg-white p-6 rounded-xl shadow">
          <p className="text-gray-500">Parent Products Revenue</p>
          <h2 className="text-2xl font-bold mt-2 text-blue-600">
            ₹{revenue.parent.toLocaleString()}
          </h2>
          <p className="text-sm text-gray-400 mt-1">
            {parentPercent}% of total revenue
          </p>
        </div>

        <div className="bg-white p-6 rounded-xl shadow">
          <p className="text-gray-500">Admin Products Revenue</p>
          <h2 className="text-2xl font-bold mt-2 text-red-600">
            ₹{revenue.admin.toLocaleString()}
          </h2>
          <p className="text-sm text-gray-400 mt-1">
            {adminPercent}% of total revenue
          </p>
        </div>

        <div className="bg-gradient-to-r from-green-500 to-green-600 p-6 rounded-xl shadow text-white">
          <p className="opacity-80">Total Revenue</p>
          <h2 className="text-3xl font-bold mt-2">
            ₹{totalRevenue.toLocaleString()}
          </h2>
          <p className="text-sm opacity-80 mt-1">
            100% combined revenue
          </p>
        </div>

      </div>

      {/* ================= CHARTS ================= */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">

        {/* BAR GRAPH */}
        <div className="bg-white p-6 rounded-xl shadow">
          <h2 className="text-lg font-semibold mb-4">
            Parent vs Admin Product Orders
          </h2>
          <Bar data={productOrderData} />
        </div>

        {/* PIE GRAPH */}
        <div className="bg-white p-6 rounded-xl shadow">
          <h2 className="text-lg font-semibold mb-4">
            Order Status Distribution
          </h2>
          <Pie data={orderStatusData} />
        </div>

      </div>

    </div>
  )
}

export default Dashboard