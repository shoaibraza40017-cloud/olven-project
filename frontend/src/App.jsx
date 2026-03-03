
import Navbar from './components/Navbar'
import { Route, Routes } from 'react-router-dom'
import Home from './pages/Home'
import Collection from './pages/Collection'
import About from './pages/About'
import Contact from './pages/Contact'
import Login from './pages/Login'
import Products from './pages/Products'
import Cart from './pages/Cart'
import PlaceOrder from './pages/PlaceOrder'
import Orders from './pages/Orders'
import Avish from './pages/Avish'
import Footer from './components/Footer'
import SearchBar from './components/SearchBar'
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css'
import Womens from './pages/Womens'
import Mens from './pages/Mens'
import Accessories from './pages/Accessories'
import Wishlist from './pages/Wishlist'
import ForgotPassword from './pages/ForgotPassword'
import ResetPassword from './pages/ResetPassword'
import Register from './pages/Register'
// import AvishProductsDetails from './pages/AvishProductsDetails'
// import AvishCart from './pages/AvishCart'
// import AvishAddress from './pages/AvishAddress'
// import AvishPlaceOrder from './pages/AvishPlaceOrder'
// import Checkout from './pages/Checkout'
// import AvishOrders  from './pages/AvishOrders'
// import AvishOrderDetails from './pages/AvishOrderDetails'

import React, { useEffect } from 'react';
import AOS from 'aos';
import 'aos/dist/aos.css';

const App = () => {
  useEffect(() => {
  AOS.init({
    duration: 1000, // Animation duration
  });
}, []);

  return (
    // <div className=' px-4 sm:px-[5vw] md:px-[7vw] lg:px-[8vw]'>
    <div className=' bg-gray-50'>
    <ToastContainer  
       position="top-right"
       autoClose={2000}
       hideProgressBar={true}
       />
    <Navbar/>
    <SearchBar/>
      <Routes>
          <Route path='/' element={<Home/>} />
          <Route path='/collection' element={<Collection/>} />
          <Route path='/avish' element={<Avish/>} />
          <Route path='/womens' element={<Womens/>} />
          <Route path='/mens' element={<Mens/>} />
          <Route path='/avish-product' element={<Accessories/>} />
          <Route path='/about' element={<About/>} />
          <Route path='/contact' element={<Contact/>} />
          <Route path='/product/:productId' element={<Products/>} />
          <Route path='/cart' element={<Cart/>} />
          <Route path='/wishlist' element={<Wishlist/>} />
          <Route path="/register" element={<Register />} />
          <Route path="/login" element={<Login />} />
          <Route path="/forgot-password" element={<ForgotPassword />} />
          <Route path="/reset-password/:token" element={<ResetPassword />} />
          <Route path='/place-order' element={<PlaceOrder/>} />
          <Route path='/orders' element={<Orders/>} />
          {/* <Route path="/product/:id" element={<AvishProductsDetails />} /> */}
          {/* <Route path="/avish-cart" element={<AvishCart />} />
          <Route path="/avish-address" element={<AvishAddress />} />
          <Route path="/avish-place-order" element={<AvishPlaceOrder />} />
          <Route path="/checkout" element={<Checkout />} />
          <Route path="/orders" element={<AvishOrders />} />
          <Route path="/orders/:id" element={<AvishOrderDetails />} /> */}
      </Routes>
      <Footer/>
    </div>
  )
}

export default App