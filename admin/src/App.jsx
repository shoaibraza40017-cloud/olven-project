import React, { useEffect, useState } from "react";
import Navbar from "./components/Navbar";
import SideBar from "./components/SideBar";
import { Route, Routes } from "react-router-dom";
import Add from "./pages/Add";
import List from "./pages/List";
import Orders from "./pages/Orders";
import Login from "./components/Login";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import Edit from "./pages/Edit";
import Coupon from "./pages/Coupon";
import Dashboard from "./pages/Dashboard";
import Users from "./pages/Users";
import HeroUpload from "./pages/HeroUpload";
import ArifBanner from "./pages/ArifBanner";
import Review from "./pages/Review";
import Media from "./pages/MediaUpload";
import CustomOrders from "./pages/CustomOrders";

export const backendUrl =
  import.meta.env.VITE_BACKEND_URL || "http://localhost:5000";

const App = () => {
  const [token, setToken] = useState("");

  useEffect(() => {
    const savedToken = localStorage.getItem("token");
    if (savedToken) {
      setToken(savedToken);
    }
  }, []);

  // Save token whenever it changes
  useEffect(() => {
    if (token) {
      localStorage.setItem("token", token);
    } else {
      localStorage.removeItem("token");
    }
  }, [token]);

  if (!token) {
    return (
      <>
        <ToastContainer position="top-right" autoClose={3000} />
        <Login setToken={setToken} />
      </>
    );
  }

  return (
    <div className="h-screen overflow-hidden bg-gray-50">
      <ToastContainer position="top-right" autoClose={3000} />

      <Navbar setToken={setToken} />

      <div className="flex h-[calc(100vh-64px)]">
        <SideBar />

        <main className="flex-1 overflow-y-auto p-6">
          <Routes>
            {/* Pass token to Dashboard */}
            <Route path="/" element={<Dashboard token={token} />} />

            <Route path="/add" element={<Add token={token} />} />
            <Route path="/list" element={<List token={token} />} />
            <Route path="/editProduct/:id" element={<Edit token={token} />} />
            <Route path="/orders" element={<Orders token={token} />} />
            <Route path="/custom-orders" element={<CustomOrders token={token} />} />
            <Route path="/coupons" element={<Coupon token={token} />} />
            <Route path="/users" element={<Users token={token} />} />
            <Route path="/admin/hero" element={<HeroUpload token={token} />} />
            <Route
              path="/admin/hero/arif"
              element={<ArifBanner token={token} />}
            />
            <Route path="/review" element={<Review token={token} />} />
            <Route
              path="/latest-callection"
              element={<Media token={token} />}
            />
          </Routes>
        </main>
      </div>
    </div>
  );
};

export default App;