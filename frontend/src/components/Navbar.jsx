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
  const [mobileSearchOpen, setMobileSearchOpen] = useState(false);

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
    hidden: { x: "-100%" },
    visible: { 
      x: 0,
      transition: {
        type: "spring",
        stiffness: 300,
        damping: 30
      }
    },
    exit: { 
      x: "-100%",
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

  const handleMobileSearchClick = () => {
    setMobileSearchOpen(true);
    setShowSearch(true);
  };

  return (
    <>
      <motion.header
        variants={navbarVariants}
        initial="initial"
        animate="animate"
        className={`fixed top-0 left-0 w-full bg-gray-200 backdrop-blur-md z-50 transition-all duration-300 ${
          scrolled ? "shadow-lg" : "shadow-none"
        }`}
      >
        {/* Desktop Layout */}
        <div className="hidden lg:block">
          <div className="max-w-[1400px] mx-auto flex items-center justify-between px-4 sm:px-6 lg:px-8 py-2 sm:py-3">
            {/* LEFT - Logo */}
            <div className="flex items-center justify-center">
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
            </div>

            {/* CENTER - Search */}
            <motion.div 
              className="flex-1 max-w-md mx-4 lg:mx-8"
              animate={{ scale: searchExpanded ? 1.02 : 1 }}
              transition={{ type: "spring", stiffness: 400 }}
            >
              <div 
                className={`w-full bg-gray-100 rounded-full flex items-center px-4 py-2 transition-all duration-300 ${
                  searchExpanded ? "ring-2 ring-green-600 shadow-lg" : ""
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

            {/* RIGHT - Icons */}
            <div className="flex items-center gap-3 sm:gap-5 lg:gap-6">
              {/* Profile */}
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
                  className="flex items-center justify-center cursor-pointer"
                >
                  <div className="relative">
                    <FaUser size={18} className="text-gray-900 group-hover:text-black transition-colors" />
                    {token && (
                      <motion.span
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        className="absolute -top-1 -right-1 w-2 h-2 bg-black rounded-full"
                      />
                    )}
                  </div>
                </button>

                <AnimatePresence>
                  {token && hoveredProfile && (
                    <motion.div
                      variants={profileMenuVariants}
                      initial="hidden"
                      animate="visible"
                      exit="exit"
                      className="absolute top-12 right-0 bg-white rounded-xl shadow-xl border border-gray-100 overflow-hidden min-w-[180px] z-50"
                    >
                      <div className="bg-[#84B179] p-3 text-gray-50">
                        <p className="text-sm font-semibold">My Account</p>
                      </div>
                      <div className="py-2">
                        <motion.button
                          whileHover={{ x: 5, backgroundColor: "#f3f4f6" }}
                          className="w-full text-left px-4 py-2.5 text-sm flex items-center gap-3 transition-colors"
                          onClick={() => navigate("/orders")}
                        >
                          <FaThLarge className="text-gray-800" size={14} />
                          My Orders
                        </motion.button>
                        <motion.button
                          whileHover={{ x: 5, backgroundColor: "#f3f4f6" }}
                          className="w-full text-left px-4 py-2.5 text-sm flex items-center gap-3 transition-colors"
                          onClick={() => navigate("/wishlist")}
                        >
                          <FaHeart className="text-gray-800" size={14} />
                          Wishlist
                        </motion.button>
                        <motion.button
                          whileHover={{ x: 5, backgroundColor: "#fef2f2" }}
                          className="w-full text-left px-4 py-2.5 text-sm flex items-center gap-3 text-[#84B179] transition-colors"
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

              {/* Wishlist */}
              <motion.div
                variants={iconVariants}
                initial="initial"
                whileHover="hover"
                whileTap="tap"
              >
                <Link to="/wishlist" className="flex items-center relative group">
                  <div className="relative">
                    <FaHeart size={18} className="text-black group-hover:text-black transition-colors" />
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
                </Link>
              </motion.div>

              {/* Cart */}
              <motion.div
                variants={iconVariants}
                initial="initial"
                whileHover="hover"
                whileTap="tap"
              >
                <Link to="/cart" className="flex justify-center items-center relative group">
                  <div className="relative group-hover:text-black">
                    <img 
                      src={assets.cart_icon} 
                      className="w-4 sm:w-5 filter group-hover:text-black transition-all" 
                      alt="cart" 
                    />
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
                </Link>
              </motion.div>
            </div>
          </div>

          {/* Desktop Navigation Links */}
          <nav className="flex items-center justify-center gap-5 xl:gap-7 pb-2">
            {navLinks.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                className={({ isActive }) =>
                  `relative group px-1 py-2 text-sm font-semibold tracking-wide transition-colors ${
                    isActive ? "text-black" : "text-black hover:text-black"
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    <span className="relative z-10">{link.name}</span>
                    <motion.span
                      initial={{ width: 0 }}
                      animate={{ width: isActive ? "100%" : 0 }}
                      whileHover={{ width: "100%" }}
                      transition={{ duration: 0.3 }}
                      className="absolute bottom-0 left-0 h-0.5 bg-black"
                    />
                  </>
                )}
              </NavLink>
            ))}
          </nav>
        </div>

        {/* Mobile Layout */}
        <div className="lg:hidden">
          <div className="flex items-center justify-between px-4 py-2">
            {/* LEFT - Menu Button */}
            <motion.button
              variants={iconVariants}
              initial="initial"
              whileHover="hover"
              whileTap="tap"
              onClick={() => setVisible(true)}
              className="p-2 hover:bg-white rounded-full transition-colors"
            >
              <FaBars size={20} className="text-black" />
            </motion.button>

            {/* CENTER - Logo */}
            <motion.div
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Link to="/" className="block">
                <img
                  src={assets.navbar_logo}
                  alt="DudeDice"
                  className="h-8 object-contain"
                />
              </Link>
            </motion.div>

            {/* RIGHT - Search & Cart Icons */}
            <div className="flex items-center gap-4">
              {/* Search Icon */}
              <motion.button
                variants={iconVariants}
                initial="initial"
                whileHover="hover"
                whileTap="tap"
                onClick={handleMobileSearchClick}
                className="p-2 hover:bg-white rounded-full transition-colors"
              >
                <FaSearch size={18} className="text-gray-900" />
              </motion.button>

              {/* Cart Icon */}
              <motion.div
                variants={iconVariants}
                initial="initial"
                whileHover="hover"
                whileTap="tap"
              >
                <Link to="/cart" className="relative block p-2 hover:bg-white rounded-full transition-colors">
                  <img 
                    src={assets.cart_icon} 
                    className="w-4" 
                    alt="cart" 
                  />
                  <AnimatePresence>
                    {getCartCount() > 0 && (
                      <motion.span
                        variants={badgeVariants}
                        initial="initial"
                        animate="animate"
                        exit="initial"
                        className="absolute -top-1 -right-1 bg-pink-50 text-white text-[10px] font-bold rounded-full w-4 h-4 flex items-center justify-center shadow-lg"
                      >
                        {getCartCount()}
                      </motion.span>
                    )}
                  </AnimatePresence>
                </Link>
              </motion.div>
            </div>
          </div>
        </div>
      </motion.header>

      {/* Mobile Search Modal */}
      <AnimatePresence>
        {mobileSearchOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => {
                setMobileSearchOpen(false);
                setShowSearch(false);
              }}
              className="fixed inset-0 bg-black/50 z-50"
            />
            <motion.div
              initial={{ y: -100, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -100, opacity: 0 }}
              transition={{ type: "spring", damping: 25, stiffness: 300 }}
              className="fixed top-0 left-0 right-0 bg-white z-50 p-4 shadow-lg rounded-b-2xl"
            >
              <div className="flex items-center gap-3">
                <div className="flex-1 bg-gray-100 rounded-full flex items-center px-4 py-3">
                  <FaSearch className="w-4 h-4 text-gray-500 mr-2" />
                  <input
                    type="text"
                    placeholder="Search for products, brands and more"
                    className="bg-transparent outline-none w-full text-sm placeholder-gray-400"
                    autoFocus
                  />
                </div>
                <button
                  onClick={() => {
                    setMobileSearchOpen(false);
                    setShowSearch(false);
                  }}
                  className="px-3 py-2 text-sm font-medium text-gray-600"
                >
                  Cancel
                </button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* Mobile Menu Drawer - Left Side with Profile inside */}
      <AnimatePresence>
        {visible && (
          <>
            <motion.div
              variants={backdropVariants}
              initial="hidden"
              animate="visible"
              exit="exit"
              onClick={() => setVisible(false)}
              className="fixed inset-0 bg-black/60 z-40 backdrop-blur-sm"
            />

            <motion.div
              variants={mobileMenuVariants}
              initial="hidden"
              animate="visible"
              exit="exit"
              className="fixed top-0 left-0 h-full w-[85%] max-w-sm bg-white z-50 shadow-2xl"
            >
              <div className="bg-black p-6 text-white">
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
                      <p className="text-sm text-white">Welcome back!</p>
                      <p className="font-semibold text-white">User</p>
                    </div>
                  </motion.div>
                )}
              </div>

              <nav className="flex flex-col p-4">
                {/* Navigation Links */}
                {navLinks.map((link, index) => (
                  <motion.div
                    key={link.to}
                    initial={{ x: -20, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    transition={{ delay: 0.1 * (index + 1) }}
                  >
                    <NavLink
                      to={link.to}
                      onClick={() => setVisible(false)}
                      className={({ isActive }) =>
                        `flex items-center gap-4 py-4 px-3 rounded-xl transition-all ${
                          isActive ? "bg-gray-100 text-gray-900" : "hover:bg-gray-50"
                        }`
                      }
                    >
                      <link.icon className="text-lg text-black" />
                      <span className="font-medium">{link.name}</span>
                    </NavLink>
                  </motion.div>
                ))}

                {/* Profile Section in Mobile Menu */}
                <motion.div
                  initial={{ x: -20, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ delay: 0.5 }}
                  className="mt-4 pt-4 border-t border-gray-200"
                >
                  <div className="text-xs text-gray-400 px-3 py-2">ACCOUNT</div>
                  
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
                      <FaUser className="text-black text-lg" />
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
                        <FaThLarge className="text-black text-lg" />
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
                        <FaHeart className="text-black text-lg" />
                        <span className="font-medium">Wishlist</span>
                      </motion.button>
                      
                      <motion.button
                        whileHover={{ scale: 1.02, x: 5 }}
                        whileTap={{ scale: 0.98 }}
                        onClick={() => {
                          logout();
                          setVisible(false);
                        }}
                        className="w-full flex items-center gap-4 py-4 px-3 rounded-xl hover:bg-red-50 text-black mt-1"
                      >
                        <span className="text-lg">↪</span>
                        <span className="font-medium">Logout</span>
                      </motion.button>
                    </>
                  )}
                </motion.div>
              </nav>

              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.6 }}
                className="absolute bottom-0 left-0 right-0 p-4 text-center text-xs text-gray-500 border-t"
              >
                <p>© 2026 DudeDice. All rights reserved.</p>
              </motion.div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      <style jsx>{`
        .overflow-hidden {
          overflow: hidden;
        }
        .backdrop-blur-sm {
          backdrop-filter: blur(4px);
        }
      `}</style>
    </>
  );
};

export default Navbar;