import React, { useEffect } from "react";
import { Routes, Route, useLocation } from "react-router-dom";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import AOS from "aos";
import "aos/dist/aos.css";
import Navbar from "./components/Navbar";
import SearchBar from "./components/SearchBar";
import Footer from "./components/Footer";
// import Home from "./pages/Home";
import Collection from "./pages/Collection";
import About from "./pages/About";
import Contact from "./pages/Contact";
import Login from "./pages/Login";
import Register from "./pages/Register";
import ForgotPassword from "./pages/ForgotPassword";
import ResetPassword from "./pages/ResetPassword";
import Products from "./pages/Products";
import Cart from "./pages/Cart";
import PlaceOrder from "./pages/PlaceOrder";
import Orders from "./pages/Orders";
// import Avish from "./pages/Avish";
import Womens from "./pages/Womens";
import Mens from "./pages/Mens";
import Accessories from "./pages/Accessories";
import Wishlist from "./pages/Wishlist";
import OrderDetails from "./pages/OrderDetails";
import Profile from "./pages/Profile";
import Checkout from "./pages/BuyNow";
import Customize from "./pages/Customize";

const App = () => {
  const location = useLocation();

  useEffect(() => {
    AOS.init({
      duration: 1000,
    });
  }, []);

  const authRoutes = [
    "/login",
    "/register",
    "/forgot-password",
  ];

  const isAuthPage =
    authRoutes.includes(location.pathname) ||
    location.pathname.startsWith("/reset-password");

  // Hide footer only on Orders & Order Details pages
  const hideFooter =
    location.pathname === "/orders" ||
    location.pathname.startsWith("/orders/") ||
    location.pathname === "/product" ||
    location.pathname.startsWith("/product/") ||
    location.pathname === "/cart" ||
    location.pathname.startsWith("/cart/") ||
    location.pathname === "/place-order" ||
    location.pathname.startsWith("/place-order/") ||
    location.pathname === "/profile" ||
    location.pathname.startsWith("/profile/") ||
    location.pathname === "/wishlist" ||
    location.pathname.startsWith("/wishlist/") ||
    location.pathname === "/checkout" ||
    location.pathname.startsWith("/checkout/");
  return (
    <div className="bg-gray-50 min-h-screen">
      <ToastContainer
        position="top-right"
        autoClose={2000}
        hideProgressBar
      />

      {!isAuthPage && <Navbar />}
      {!isAuthPage && <SearchBar />}

      <Routes>
        {/*<Route path="/" element={<Home />} />*/}
        <Route path="/profile" element={<Profile />} />
        <Route path="/collection" element={<Collection />} />
        {/* <Route path="/avish" element={<Avish />} /> */}
        <Route path="/womens" element={<Womens />} />
        <Route path="/mens" element={<Mens />} />
        {/* <Route path="/avish-product" element={<Accessories />} /> */}
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/product/:productId" element={<Products />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/wishlist" element={<Wishlist />} />
        <Route path="/register" element={<Register />} />
        <Route path="/login" element={<Login />} />
        <Route path="/forgot-password" element={<ForgotPassword />} />
        <Route
          path="/reset-password/:token"
          element={<ResetPassword />}
        />
        <Route path="/place-order" element={<PlaceOrder />} />
        <Route path="/orders" element={<Orders />} />
        <Route
          path="/orders/:orderId/:itemId"
          element={<OrderDetails />}
        />
        <Route path="/checkout" element={<Checkout />} />
        <Route path="/customize" element={<Customize />} />
      </Routes>

      {!isAuthPage && !hideFooter && <Footer />}
    </div>
  );
};

export default App;