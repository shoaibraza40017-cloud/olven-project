import React, { useContext, useEffect, useState } from "react";
import { assets } from "../assets/assets";
import { Link, NavLink } from "react-router-dom";
import { ShopContext } from "../context/ShopContext";
import { motion, AnimatePresence } from "framer-motion";

import {
  FaHeart,
  FaUser,
  FaBars,
  FaTimes,
  FaSearch,
  FaHome,
  FaThLarge,
  FaInfoCircle,
  FaEnvelope,
  FaStar,
} from "react-icons/fa";

const Navbar = () => {
  const [visible, setVisible] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [searchExpanded, setSearchExpanded] = useState(false);
  const [hoveredProfile, setHoveredProfile] = useState(false);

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
    { name: 'Home', to: '/', icon: FaHome },
    { name: 'Collection', to: '/collection', icon: FaThLarge },
    { name: 'About Us', to: '/about', icon: FaInfoCircle },
    { name: 'Contact', to: '/contact', icon: FaEnvelope },
    { name: 'Avish Product', to: '/avish-product', icon: FaStar },
  ];

  // Animation variants
  const navbarVariants = {
    initial: { y: -100 },
    animate: { 
      y: 0,
      transition: {
        type: "spring",
        stiffness: 100,
        damping: 20
      }
    }
  };

  const mobileMenuVariants = {
    hidden: { x: "100%" },
    visible: { 
      x: 0,
      transition: {
        type: "spring",
        stiffness: 300,
        damping: 30
      }
    },
    exit: { 
      x: "100%",
      transition: {
        type: "spring",
        stiffness: 300,
        damping: 30
      }
    }
  };

  const backdropVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1 },
    exit: { opacity: 0 }
  };

  const profileMenuVariants = {
    hidden: { 
      opacity: 0,
      y: -10,
      scale: 0.95
    },
    visible: { 
      opacity: 1,
      y: 0,
      scale: 1,
      transition: {
        type: "spring",
        stiffness: 400,
        damping: 25
      }
    },
    exit: {
      opacity: 0,
      y: -10,
      scale: 0.95,
      transition: {
        duration: 0.2
      }
    }
  };

  const iconVariants = {
    initial: { scale: 1 },
    hover: { 
      scale: 1.1,
      transition: {
        type: "spring",
        stiffness: 400,
        damping: 10
      }
    },
    tap: { scale: 0.9 }
  };

  const badgeVariants = {
    initial: { scale: 0 },
    animate: { 
      scale: 1,
      transition: {
        type: "spring",
        stiffness: 500,
        damping: 15
      }
    }
  };

  return (
    <>
      <motion.header
        variants={navbarVariants}
        initial="initial"
        animate="animate"
        className={`fixed top-0 left-0 w-full bg-white/95 backdrop-blur-md z-50 transition-all duration-300 ${
          scrolled ? "shadow-lg" : "shadow-none"
        }`}
      >
        <div className="max-w-[1400px] mx-auto flex items-center justify-between px-4 sm:px-6 lg:px-8 py-2 sm:py-3">
          {/* ================= LEFT SECTION ================= */}
          <div className="flex items-center gap-4 sm:gap-6 lg:gap-10">
            {/* Logo with animation */}
            <motion.div
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Link to="/" className="block">
                <img
                  src={assets.navbar_logo}
                  alt="DudeDice"
                  className="h-8 sm:h-10 object-contain"
                />
              </Link>
            </motion.div>

            {/* Desktop Navigation Links */}
            <nav className="hidden lg:flex items-center gap-5 xl:gap-7">
              {navLinks.map((link) => (
                <NavLink
                  key={link.to}
                  to={link.to}
                  className={({ isActive }) =>
                    `relative group px-1 py-2 text-sm font-semibold tracking-wide transition-colors ${
                      isActive
                        ? "text-pink-600"
                        : "text-gray-700 hover:text-pink-600"
                    }`
                  }
                >
                  {({ isActive }) => (
                    <>
                      <span className="relative z-10">{link.name}</span>
                      
                      {/* Animated underline */}
                      <motion.span
                        initial={{ width: 0 }}
                        animate={{ width: isActive ? "100%" : 0 }}
                        whileHover={{ width: "100%" }}
                        transition={{ duration: 0.3 }}
                        className="absolute bottom-0 left-0 h-0.5 bg-pink-600"
                      />
                    </>
                  )}
                </NavLink>
              ))}
            </nav>
          </div>

          {/* ================= CENTER SEARCH ================= */}
          <motion.div 
            className="hidden md:block flex-1 max-w-md mx-4 lg:mx-8"
            animate={{ scale: searchExpanded ? 1.02 : 1 }}
            transition={{ type: "spring", stiffness: 400 }}
          >
            <div 
              className={`w-full bg-gray-100 rounded-full flex items-center px-4 py-2 transition-all duration-300 ${
                searchExpanded ? "ring-2 ring-pink-600 shadow-lg" : ""
              }`}
            >
              <motion.div
                animate={{ rotate: searchExpanded ? 90 : 0 }}
                transition={{ duration: 0.3 }}
              >
                <FaSearch className="w-4 h-4 text-gray-500 mr-2" />
              </motion.div>

              <input
                type="text"
                placeholder="Search for products, brands and more"
                className="bg-transparent outline-none w-full text-sm placeholder-gray-400"
                onFocus={() => {
                  setShowSearch(true);
                  setSearchExpanded(true);
                }}
                onBlur={() => setSearchExpanded(false)}
              />

              {/* Search hint tooltip */}
              <AnimatePresence>
                {searchExpanded && (
                  <motion.kbd
                    initial={{ opacity: 0, x: 10 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: 10 }}
                    className="hidden sm:inline-block text-xs bg-gray-200 px-2 py-1 rounded"
                  >
                    ↵
                  </motion.kbd>
                )}
              </AnimatePresence>
            </div>
          </motion.div>

          {/* ================= RIGHT ICONS ================= */}
          <div className="flex items-center gap-3 sm:gap-5 lg:gap-6">
            {/* PROFILE */}
            <motion.div
              variants={iconVariants}
              initial="initial"
              whileHover="hover"
              whileTap="tap"
              className="relative group"
              onHoverStart={() => setHoveredProfile(true)}
              onHoverEnd={() => setHoveredProfile(false)}
            >
              <button
                onClick={() => token || navigate("/login")}
                className="flex flex-col items-center cursor-pointer"
              >
                <div className="relative">
                  <FaUser size={18} className="text-gray-700 group-hover:text-pink-600 transition-colors" />
                  
                  {/* Active indicator dot for logged in users */}
                  {token && (
                    <motion.span
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      className="absolute -top-1 -right-1 w-2 h-2 bg-green-500 rounded-full"
                    />
                  )}
                </div>
                <span className="text-[10px] sm:text-xs mt-1 text-gray-600 group-hover:text-pink-600 transition-colors">
                  Profile
                </span>
              </button>

              {/* Profile Dropdown for Desktop */}
              <AnimatePresence>
                {token && hoveredProfile && (
                  <motion.div
                    variants={profileMenuVariants}
                    initial="hidden"
                    animate="visible"
                    exit="exit"
                    className="absolute top-12 right-0 bg-white rounded-xl shadow-xl border border-gray-100 overflow-hidden min-w-[180px] z-50"
                  >
                    {/* Header */}
                    <div className="bg-gradient-to-r from-pink-50 to-pink-50 p-3 text-gray-700">
                      <p className="text-sm font-semibold">My Account</p>
                    </div>

                    {/* Menu Items */}
                    <div className="py-2">
                      <motion.button
                        whileHover={{ x: 5, backgroundColor: "#f3f4f6" }}
                        className="w-full text-left px-4 py-2.5 text-sm flex items-center gap-3 transition-colors"
                        onClick={() => navigate("/orders")}
                      >
                        <FaThLarge className="text-gray-500" size={14} />
                        My Orders
                      </motion.button>

                      <motion.button
                        whileHover={{ x: 5, backgroundColor: "#f3f4f6" }}
                        className="w-full text-left px-4 py-2.5 text-sm flex items-center gap-3 transition-colors"
                        onClick={() => navigate("/wishlist")}
                      >
                        <FaHeart className="text-gray-500" size={14} />
                        Wishlist
                      </motion.button>

                      <motion.button
                        whileHover={{ x: 5, backgroundColor: "#fef2f2" }}
                        className="w-full text-left px-4 py-2.5 text-sm flex items-center gap-3 text-red-500 transition-colors"
                        onClick={logout}
                      >
                        <span className="text-lg">↪</span>
                        Logout
                      </motion.button>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>

            {/* WISHLIST */}
            <motion.div
              variants={iconVariants}
              initial="initial"
              whileHover="hover"
              whileTap="tap"
            >
              <Link to="/wishlist" className="flex flex-col items-center relative group">
                <div className="relative">
                  <FaHeart size={18} className="text-gray-700 group-hover:text-pink-600 transition-colors" />
                  
                  {/* Wishlist Badge */}
                  <AnimatePresence>
                    {wishlistItems?.length > 0 && (
                      <motion.span
                        variants={badgeVariants}
                        initial="initial"
                        animate="animate"
                        exit="initial"
                        className="absolute -top-2 -right-2 bg-pink-50 text-white text-[10px] font-bold rounded-full w-4 h-4 flex items-center justify-center shadow-lg"
                      >
                        {wishlistItems.length}
                      </motion.span>
                    )}
                  </AnimatePresence>
                </div>
                <span className="text-[10px] sm:text-xs mt-1 text-gray-600 group-hover:text-pink-600 transition-colors">
                  Wishlist
                </span>
              </Link>
            </motion.div>

            {/* BAG */}
            <motion.div
              variants={iconVariants}
              initial="initial"
              whileHover="hover"
              whileTap="tap"
            >
              <Link to="/cart" className="flex flex-col items-center relative group">
                <div className="relative">
                  <img 
                    src={assets.cart_icon} 
                    className="w-4 sm:w-5 filter group-hover:brightness-50 transition-all" 
                    alt="cart" 
                  />
                  
                  {/* Cart Badge */}
                  <AnimatePresence>
                    {getCartCount() > 0 && (
                      <motion.span
                        variants={badgeVariants}
                        initial="initial"
                        animate="animate"
                        exit="initial"
                        className="absolute -top-2 -right-2 bg-pink-50 text-white text-[10px] font-bold rounded-full w-4 h-4 flex items-center justify-center shadow-lg"
                      >
                        {getCartCount()}
                      </motion.span>
                    )}
                  </AnimatePresence>
                </div>
                <span className="text-[10px] sm:text-xs mt-1 text-gray-600 group-hover:text-pink-600 transition-colors">
                  Bag
                </span>
              </Link>
            </motion.div>

            {/* MOBILE MENU BUTTON */}
            <motion.button
              variants={iconVariants}
              initial="initial"
              whileHover="hover"
              whileTap="tap"
              onClick={() => setVisible(true)}
              className="lg:hidden ml-1 sm:ml-2 p-2 hover:bg-gray-100 rounded-full transition-colors"
            >
              <FaBars size={18} className="text-gray-700" />
            </motion.button>
          </div>
        </div>

        {/* Mobile Search Bar (visible only on mobile) */}
        <AnimatePresence>
          {!searchExpanded && (
            <motion.div 
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="md:hidden px-4 pb-3"
            >
              <div className="bg-gray-100 rounded-full flex items-center px-4 py-2">
                <FaSearch className="w-4 h-4 text-gray-500 mr-2" />
                <input
                  type="text"
                  placeholder="Search..."
                  className="bg-transparent outline-none w-full text-sm"
                  onFocus={() => setShowSearch(true)}
                />
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.header>

      {/* ========================= */}
      {/* MOBILE DRAWER */}
      {/* ========================= */}

      <AnimatePresence>
        {visible && (
          <>
            {/* Backdrop */}
            <motion.div
              variants={backdropVariants}
              initial="hidden"
              animate="visible"
              exit="exit"
              onClick={() => setVisible(false)}
              className="fixed inset-0 bg-black/60 z-40 backdrop-blur-sm"
            />

            {/* Mobile Menu */}
            <motion.div
              variants={mobileMenuVariants}
              initial="hidden"
              animate="visible"
              exit="exit"
              className="fixed top-0 right-0 h-full w-[85%] max-w-sm bg-white z-50 shadow-2xl"
            >
              {/* Menu Header */}
              <div className="bg-gradient-to-r from-pink-100 to-pink-100 p-6 text-white">
                <div className="flex justify-between items-center mb-4">
                  <motion.img
                    initial={{ x: -20, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    transition={{ delay: 0.2 }}
                    src={assets.navbar_logo}
                    alt="logo"
                    className="h-8 brightness-0 invert"
                  />
                  <motion.button
                    whileHover={{ scale: 1.1, rotate: 90 }}
                    whileTap={{ scale: 0.9 }}
                    onClick={() => setVisible(false)}
                    className="p-2 hover:bg-white/20 rounded-full transition-colors"
                  >
                    <FaTimes size={20} />
                  </motion.button>
                </div>
                
                {/* User Info if logged in */}
                {token && (
                  <motion.div
                    initial={{ y: 10, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ delay: 0.3 }}
                    className="flex items-center gap-3"
                  >
                    <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center">
                      <FaUser size={16} />
                    </div>
                    <div>
                      <p className="text-sm opacity-90">Welcome back!</p>
                      <p className="font-semibold">User</p>
                    </div>
                  </motion.div>
                )}
              </div>

              {/* Navigation Links */}
              <nav className="flex flex-col p-4">
                {navLinks.map((link, index) => (
                  <motion.div
                    key={link.to}
                    initial={{ x: 20, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    transition={{ delay: 0.1 * (index + 1) }}
                  >
                    <NavLink
                      to={link.to}
                      onClick={() => setVisible(false)}
                      className={({ isActive }) =>
                        `flex items-center gap-4 py-4 px-3 rounded-xl transition-all ${
                          isActive
                            ? "bg-pink-50 text-pink-600"
                            : "hover:bg-gray-50"
                        }`
                      }
                    >
                      <link.icon className={({ isActive }) => 
                        `text-lg ${isActive ? "text-white" : "text-gray-500"}`
                      } />
                      <span className="font-medium">{link.name}</span>
                    </NavLink>
                  </motion.div>
                ))}

                {/* Auth Links */}
                <motion.div
                  initial={{ x: 20, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ delay: 0.5 }}
                  className="mt-4 pt-4 border-t border-gray-200"
                >
                  {!token ? (
                    <motion.button
                      whileHover={{ scale: 1.02, x: 5 }}
                      whileTap={{ scale: 0.98 }}
                      onClick={() => {
                        navigate("/login");
                        setVisible(false);
                      }}
                      className="w-full flex items-center gap-4 py-4 px-3 rounded-xl hover:bg-gray-50"
                    >
                      <FaUser className="text-gray-500" />
                      <span className="font-medium">Login / Sign Up</span>
                    </motion.button>
                  ) : (
                    <>
                      <motion.button
                        whileHover={{ scale: 1.02, x: 5 }}
                        whileTap={{ scale: 0.98 }}
                        onClick={() => {
                          navigate("/orders");
                          setVisible(false);
                        }}
                        className="w-full flex items-center gap-4 py-4 px-3 rounded-xl hover:bg-gray-50"
                      >
                        <FaThLarge className="text-gray-500" />
                        <span className="font-medium">My Orders</span>
                      </motion.button>

                      <motion.button
                        whileHover={{ scale: 1.02, x: 5 }}
                        whileTap={{ scale: 0.98 }}
                        onClick={() => {
                          navigate("/wishlist");
                          setVisible(false);
                        }}
                        className="w-full flex items-center gap-4 py-4 px-3 rounded-xl hover:bg-gray-50"
                      >
                        <FaHeart className="text-gray-500" />
                        <span className="font-medium">Wishlist</span>
                      </motion.button>

                      <motion.button
                        whileHover={{ scale: 1.02, x: 5, color: "#ef4444" }}
                        whileTap={{ scale: 0.98 }}
                        onClick={() => {
                          logout();
                          setVisible(false);
                        }}
                        className="w-full flex items-center gap-4 py-4 px-3 rounded-xl hover:bg-red-50 text-red-500 mt-2"
                      >
                        <span className="text-lg">↪</span>
                        <span className="font-medium">Logout</span>
                      </motion.button>
                    </>
                  )}
                </motion.div>
              </nav>

              {/* Footer */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.6 }}
                className="absolute bottom-0 left-0 right-0 p-4 text-center text-xs text-gray-500 border-t"
              >
                <p>© 2024 DudeDice. All rights reserved.</p>
              </motion.div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      <style jsx>{`
        /* Hide scrollbar for mobile menu */
        .overflow-hidden {
          overflow: hidden;
        }
        
        /* Custom backdrop blur */
        .backdrop-blur-sm {
          backdrop-filter: blur(4px);
        }
      `}</style>
    </>
  );
};

export default Navbar;