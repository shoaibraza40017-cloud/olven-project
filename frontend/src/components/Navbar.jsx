import React, { useContext,useEffect, useState } from "react";
import { assets } from "../assets/assets";
import { Link, NavLink } from "react-router-dom";
import { ShopContext } from "../context/ShopContext";

import {
  FaHeart,
  FaUser,
  FaBars,
  FaTimes,
} from "react-icons/fa";

const Navbar = () => {
  const [visible, setVisible] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  // const location = useLocation();

  const {
    setShowSearch,
    getCartCount,
    navigate,
    token,
    setToken,
    setCartItems,
    wishlistItems,
  } = useContext(ShopContext);

  useEffect(() => {
  const handleScroll = () => {
    setScrolled(window.scrollY > 10);
  };
  window.addEventListener("scroll", handleScroll);
  return () => window.removeEventListener("scroll", handleScroll);
}, []);

  const logout = () => {
    localStorage.removeItem("token");
    setToken("");
    setCartItems({});
    navigate("/login");
  };

  const navLinks = [ 
    { name: 'Home', to: '/' },
    { name: 'Collection', to: '/collection' },
    // { name: 'Accessories', to: '/accessories' },
    { name: 'About Us', to: '/about' },
    { name: 'Contact', to: '/contact' },
    { name: 'Avish Product', to: '/avish-product' },
    // { name: 'A Vish', to: '/avish' },
  ]

  return (
    <>
      {/* ========================= */}
      {/* TOP NAVBAR */}
      {/* ========================= */}

      <header
        className={`fixed top-0 left-0 w-full bg-white z-50 transition-all duration-300 ${
          scrolled ? "shadow-md" : "shadow-none"
        }`}
      >
        <div className="max-w-[1400px] mx-auto flex items-center justify-between px-6 lg:px-14 py-3">

          {/* ================= LEFT ================= */}
          <div className="flex items-center gap-10">

            {/* Logo */}
            <Link to="/">
              <img
                src={assets.navbar_logo}
                alt="logo"
                className="h-10 object-contain"
              />
            </Link>

            {/* Desktop Links */}
            <ul className="hidden lg:flex items-center gap-7 text-sm font-semibold tracking-wide">
              {navLinks.map((link) => (
                <NavLink
                  key={link.to}
                  to={link.to}
                  className={({ isActive }) =>
                    `uppercase hover:text-pink-600 transition ${
                      isActive
                        ? "text-pink-600 border-b-2 border-pink-600 pb-1"
                        : ""
                    }`
                  }
                >
                  {link.name}
                </NavLink>
              ))}
            </ul>
          </div>

          {/* ================= CENTER SEARCH ================= */}
          <div className="hidden md:flex flex-1 mx-10">
            <div className="w-full bg-gray-100 rounded-md flex items-center px-3 py-2">

              <img
                src={assets.search_icon}
                alt="search"
                className="w-4 mr-2 opacity-60"
              />

              <input
                type="text"
                placeholder="Search for products, brands and more"
                className="bg-transparent outline-none w-full text-sm"
                onFocus={() => setShowSearch(true)}
              />
            </div>
          </div>

          {/* ================= RIGHT ICONS ================= */}
          <div className="flex items-center gap-8 text-sm font-medium">

            {/* PROFILE */}
            <div
              className="flex flex-col items-center cursor-pointer relative group"
              onClick={() => token || navigate("/login")}
            >
              <FaUser size={18} />
              <span className="text-xs mt-1">Profile</span>

              {token && (
                <div className="absolute top-10 right-0 bg-white border shadow-lg hidden group-hover:flex flex-col min-w-[150px] py-2 z-50">
                  <button
                    className="text-left px-4 py-2 hover:bg-gray-100 text-sm"
                    onClick={() => navigate("/orders")}
                  >
                    My Orders
                  </button>

                  <button
                    className="text-left px-4 py-2 hover:bg-gray-100 text-sm text-red-500"
                    onClick={logout}
                  >
                    Logout
                  </button>
                </div>
              )}
            </div>

            {/* WISHLIST */}
            <Link to="/wishlist" className="flex flex-col items-center relative">
              <FaHeart size={18} />
              <span className="text-xs mt-1">Wishlist</span>

              {wishlistItems.length > 0 && (
                <span className="absolute -top-1 right-1 bg-pink-600 text-white text-[10px] rounded-full w-4 h-4 flex items-center justify-center">
                  {wishlistItems.length}
                </span>
              )}
            </Link>

            {/* BAG */}
            <Link to="/cart" className="flex flex-col items-center relative">
              <img src={assets.cart_icon} className="w-5" alt="cart" />
              <span className="text-xs mt-1">Bag</span>

              {getCartCount() > 0 && (
                <span className="absolute -top-1 right-1 bg-pink-600 text-white text-[10px] rounded-full w-4 h-4 flex items-center justify-center">
                  {getCartCount()}
                </span>
              )}
            </Link>

            {/* MOBILE MENU BUTTON */}
            <button
              onClick={() => setVisible(true)}
              className="lg:hidden ml-2"
            >
              <FaBars size={20} />
            </button>
          </div>
        </div>
      </header>

      {/* ========================= */}
      {/* MOBILE DRAWER */}
      {/* ========================= */}

      <div
        className={`fixed top-0 right-0 h-full w-[75%] max-w-xs bg-white z-50 transform ${
          visible ? "translate-x-0" : "translate-x-full"
        } transition-transform duration-300 shadow-lg`}
      >
        <div className="flex justify-between items-center p-4 border-b">
          <p className="text-lg font-semibold">Menu</p>
          <button onClick={() => setVisible(false)}>
            <FaTimes size={20} />
          </button>
        </div>

        <nav className="flex flex-col p-4 font-medium">
          {navLinks.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              onClick={() => setVisible(false)}
              className="py-3 border-b"
            >
              {link.name}
            </NavLink>
          ))}

          {!token ? (
            <button
              onClick={() => {
                navigate("/login");
                setVisible(false);
              }}
              className="text-left py-3"
            >
              Login
            </button>
          ) : (
            <>
              <button
                onClick={() => {
                  navigate("/orders");
                  setVisible(false);
                }}
                className="text-left py-3"
              >
                My Orders
              </button>

              <button
                onClick={() => {
                  logout();
                  setVisible(false);
                }}
                className="text-left py-3 text-red-500"
              >
                Logout
              </button>
            </>
          )}
        </nav>
      </div>

      {/* BACKDROP */}
      {visible && (
        <div
          onClick={() => setVisible(false)}
          className="fixed inset-0 bg-black/40 z-40"
        />
      )}
    </>
  );
};

export default Navbar;
