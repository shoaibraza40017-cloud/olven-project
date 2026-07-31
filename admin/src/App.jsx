import React, { useEffect, useState } from "react"
import Navbar from "./components/Navbar"
import SideBar from "./components/SideBar"
import { Route, Routes } from "react-router-dom"
import Add from "./pages/Add"
import List from "./pages/List"
import Orders from "./pages/Orders"
import Login from "./components/Login"
import { ToastContainer } from "react-toastify"
import "react-toastify/dist/ReactToastify.css"
import Edit from "./pages/Edit"
import Coupon from "./pages/Coupon"
// import CollabratorAdd from "./pages/CollabratorAdd"
// import CollabratorList from "./pages/CollabratorList"
// import CollabratorEdit from "./pages/CollabratorEdit"
// import CollabratorOrder from "./pages/CollabratorOrder"
// import CollabratorCoupon from "./pages/CollabratorCoupon"
import Dashboard from "./pages/Dashboard"
import Users from "./pages/Users"
import HeroUpload from "./pages/HeroUpload"
import ArifBanner from "./pages/ArifBanner"
import Review from "./pages/Review"
import Media from "./pages/MediaUpload";


export const backendUrl =
  import.meta.env.VITE_BACKEND_URL || "http://localhost:5000";

const App = () => {
  const [token, setToken] = useState(
    localStorage.getItem("token") || ""
  )
//test
  useEffect(() => {
    localStorage.setItem("token", token)
  }, [token])

  if (!token) {
    return (
      <>
        <ToastContainer />
        <Login setToken={setToken} />
      </>
    )
  }

  return (
    <div className="h-screen overflow-hidden bg-gray-50">
      <ToastContainer />

      
      <Navbar setToken={setToken} />

    
      <div className="flex h-[calc(100vh-64px)]">
        
      
        <SideBar />

        {/* Main Content */}
        <main className="flex-1 overflow-y-auto p-6">
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/add" element={<Add token={token} />} />
            <Route path="/list" element={<List token={token} />} />
            <Route path="/editProduct/:id" element={<Edit token={token} />} />
            <Route path="/orders" element={<Orders token={token} />} />
            <Route path="/coupons" element={<Coupon token={token} />} />

            {/* <Route path="/avish-add" element={<CollabratorAdd token={token} />} />
            <Route path="/avish-list" element={<CollabratorList token={token} />} />
            <Route path="/avish-edit/:id" element={<CollabratorEdit token={token} />} />
            <Route path="/avish-orders" element={<CollabratorOrder token={token} />} />
            <Route path="/avish-coupons" element={<CollabratorCoupon token={token} />} /> */}
            <Route path="/users" element={<Users />} />
            <Route path="/admin/hero" element={<HeroUpload />} />
            <Route path="/admin/hero/arif" element={<ArifBanner />} />
            <Route path="/review" element={<Review />} />
            <Route path="/latest-callection" element={<Media />} />
          </Routes>
        </main>
      </div>
    </div>
  )
}

export default App