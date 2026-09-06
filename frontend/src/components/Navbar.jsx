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
  const [searchFocused, setSearchFocused] = useState(false);

  const {
    search,
    setSearch,
    setShowSearch,
    getCartCount,
    navigate,
    token,
    setToken,
    setCartItems,
    products,
    wishlistItems,
    user,
    getProfileImage,
  } = useContext(ShopContext);

  const searchSuggestions = search.trim()
    ? products
        .filter((product) => {
          const searchableText = [
            product.name,
            product.secondaryName,
            product.category,
            product.subCategory,
            product.topwearCategory,
            product.bottomwearCategory,
          ]
            .filter(Boolean)
            .join(" ")
            .toLowerCase();
          return searchableText.includes(search.trim().toLowerCase());
        })
        .slice(0, 6)
    : [];

  const openSearchResults = (value = search) => {
    const query = value.trim();
    if (!query) return;
    setSearch(query);
    setShowSearch(true);
    setSearchFocused(false);
    setMobileSearchOpen(false);
    navigate("/collection");
  };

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
    { name: 'Customize', to: '/customize' },
    { name: 'About Us', to: '/about' },
    { name: 'Contact', to: '/contact' },
    // { name: 'Avish Product', to: '/avish-product' },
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
        className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ${
          scrolled 
            ? "bg-white/70 backdrop-blur-xl shadow-lg border-b border-white/20" 
            : "bg-white/30 backdrop-blur-md border-b border-white/20"
        }`}
      >
        {/* ==================== DESKTOP NAVBAR - GLASS DESIGN ==================== */}
        <div className="hidden lg:block">
          <div className="max-w-[1440px] mx-auto px-6 xl:px-8">
            <div className="flex items-center justify-between gap-6 py-3">
              
              {/* LEFT - Logo */}
              <Link to="/" className="flex-shrink-0">
                <img
                  src={assets.navbar_logo}
                  alt="DudeDice"
                  className="h-12 object-contain drop-shadow-sm"
                />
              </Link>

              {/* CENTER - Navigation Menu */}
              <nav className="flex items-center gap-6 xl:gap-8">
                {navLinks.map((link) => (
                  <NavLink
                    key={link.to}
                    to={link.to}
                    className={({ isActive }) =>
                      `relative group py-1 text-sm font-medium transition-colors whitespace-nowrap ${
                        isActive ? "text-black" : "text-gray-700 hover:text-black"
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
                          transition={{ duration: 0.3, ease: "easeInOut" }}
                          className="absolute bottom-0 left-0 h-0.5 bg-black rounded-full"
                        />
                      </>
                    )}
                  </NavLink>
                ))}
              </nav>

              {/* RIGHT - Search Bar + Icons */}
              <div className="flex items-center gap-4 flex-shrink-0">
                {/* Search Bar with Glass Effect */}
                <div className="relative w-64 xl:w-80">
                  <div 
                    className={`w-full bg-white/40 backdrop-blur-sm rounded-full flex items-center px-4 py-2 transition-all duration-300 border ${
                      searchExpanded 
                        ? "ring-2 ring-black/50 border-transparent bg-white/60" 
                        : "border-white/40 hover:border-white/60"
                    }`}
                  >
                    <FaSearch className="w-3.5 h-3.5 text-gray-500 mr-2" />
                    <input
                      type="text"
                      placeholder="Search..."
                      value={search}
                      className="bg-transparent outline-none w-full text-sm text-gray-700 placeholder:text-gray-400"
                      onChange={(e) => setSearch(e.target.value)}
                      onFocus={() => {
                        setSearchFocused(true);
                        setShowSearch(true);
                        setSearchExpanded(true);
                      }}
                      onKeyDown={(e) => {
                        if (e.key === "Enter") openSearchResults();
                      }}
                      onBlur={() => setSearchExpanded(false)}
                    />
                  </div>
                  {searchFocused && searchSuggestions.length > 0 && (
                    <div className="absolute left-0 right-0 top-full mt-2 overflow-hidden rounded-xl border border-gray-200 bg-white shadow-xl z-50">
                      {searchSuggestions.map((product) => (
                        <button
                          key={product._id}
                          type="button"
                          onMouseDown={() => openSearchResults(product.name)}
                          className="flex w-full items-center gap-3 px-4 py-3 text-left hover:bg-gray-50"
                        >
                          <span className="min-w-0 flex-1">
                            <span className="block truncate text-sm font-semibold text-gray-900">{product.name}</span>
                            <span className="block truncate text-xs text-gray-500">{product.category || product.topwearCategory || "Product"}</span>
                          </span>
                          <FaSearch className="shrink-0 text-xs text-gray-400" />
                        </button>
                      ))}
                    </div>
                  )}
                </div>

                {/* Profile Icon */}
                <div 
                  className="relative"
                  onMouseEnter={() => setHoveredProfile(true)}
                  onMouseLeave={() => setHoveredProfile(false)}
                >
                  <button
                    onClick={() => !token && navigate("/login")}
                    className="p-2 hover:bg-white/20 rounded-full transition-all backdrop-blur-sm"
                  >
                    <div className="relative">
                      <FaUser size={18} className="text-gray-700 hover:text-black transition-colors" />
                      {token && (
                        <span className="absolute -top-1 -right-1 w-2.5 h-2.5 bg-green-500 rounded-full border-2 border-white/60" />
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
                        className="absolute top-10 right-0 bg-white/90 backdrop-blur-xl rounded-xl shadow-xl border border-white/40 overflow-hidden min-w-[200px] z-50"
                      >
                        <div className="bg-black/80 backdrop-blur-sm px-4 py-3">
                          <p className="text-sm font-semibold text-white">My Account</p>
                        </div>
                        <div className="py-2">

                          <button
                            onClick={() => navigate("/profile")}
                            className="w-full text-left px-4 py-2.5 text-sm flex items-center gap-3 hover:bg-white/40 transition-colors"
                          >
                            <FaUser size={14} className="text-gray-600" />
                            <span>Profile</span>
                          </button>

                          <button
                            onClick={() => navigate("/orders")}
                            className="w-full text-left px-4 py-2.5 text-sm flex items-center gap-3 hover:bg-white/40 transition-colors"
                          >
                            <FaThLarge size={14} className="text-gray-600" />
                            <span>My Orders</span>
                          </button>
                          <button
                            onClick={() => navigate("/wishlist")}
                            className="w-full text-left px-4 py-2.5 text-sm flex items-center gap-3 hover:bg-white/40 transition-colors"
                          >
                            <FaHeart size={14} className="text-gray-600" />
                            <span>Wishlist</span>
                          </button>
                          <button
                            onClick={logout}
                            className="w-full text-left px-4 py-2.5 text-sm flex items-center gap-3 hover:bg-red-100/50 text-red-600 transition-colors"
                          >
                            <span className="text-lg">↪</span>
                            <span>Logout</span>
                          </button>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>

                {/* Wishlist Icon */}
                <Link to="/wishlist" className="relative p-2 hover:bg-white/20 rounded-full transition-all backdrop-blur-sm">
                  <div className="relative">
                    <FaHeart size={18} className="text-gray-700 hover:text-black transition-colors" />
                    {wishlistItems?.length > 0 && (
                      <motion.span
                        variants={badgeVariants}
                        initial="initial"
                        animate="animate"
                        exit="initial"
                        className="absolute -top-2 -right-2 bg-red-500 text-white text-[10px] font-bold rounded-full min-w-[16px] h-[16px] flex items-center justify-center px-1 shadow-md"
                      >
                        {wishlistItems.length}
                      </motion.span>
                    )}
                  </div>
                </Link>

                {/* Cart Icon */}
                <Link to="/cart" className="relative p-2 hover:bg-white/20 rounded-full transition-all backdrop-blur-sm">
                  <div className="relative">
                    <img 
                      src={assets.cart_icon} 
                      className="w-4 opacity-80 hover:opacity-100 transition-opacity" 
                      alt="cart" 
                    />
                    {getCartCount() > 0 && (
                      <motion.span
                        variants={badgeVariants}
                        initial="initial"
                        animate="animate"
                        exit="initial"
                        className="absolute -top-2 -right-2 bg-red-500 text-white text-[10px] font-bold rounded-full min-w-[16px] h-[16px] flex items-center justify-center px-1 shadow-md"
                      >
                        {getCartCount()}
                      </motion.span>
                    )}
                  </div>
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* ==================== MOBILE NAVBAR - COMPLETELY UNTOUCHED ==================== */}
        <div className="lg:hidden">
          <div className="flex items-center justify-between px-4 py-3">
            {/* LEFT - Menu Button */}
            <motion.button
              variants={iconVariants}
              initial="initial"
              whileHover="hover"
              whileTap="tap"
              onClick={() => setVisible(true)}
              className="p-2 hover:bg-white/20 rounded-full transition-colors"
            >
              <FaBars size={20} className="text-black" />
            </motion.button>

            {/* CENTER - Logo */}
            <motion.div
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Link to="/">
                <img
                  src={assets.navbar_logo}
                  alt="DudeDice"
                  className="h-11 object-contain"
                />
              </Link>
            </motion.div>

            {/* RIGHT - Search & Cart Icons */}
            <div className="flex items-center justify-center">
              {/* Search Icon */}
              <motion.button
                variants={iconVariants}
                initial="initial"
                whileHover="hover"
                whileTap="tap"
                onClick={handleMobileSearchClick}
                className="p-2 hover:bg-white/20 rounded-full transition-colors"
              >
                <FaSearch size={22} className="text-gray-600" />
              </motion.button>

              {/* Cart Icon */}
              <motion.div
                variants={iconVariants}
                initial="initial"
                whileHover="hover"
                whileTap="tap"
              >
                <Link to="/cart" className="relative block p-4 hover:bg-white/20 rounded-full transition-colors">
                  <img 
                    src={assets.cart_icon} 
                    className="w-5" 
                    alt="cart" 
                  />
                  <AnimatePresence>
                    {getCartCount() > 0 && (
                      <motion.span
                        variants={badgeVariants}
                        initial="initial"
                        animate="animate"
                        exit="initial"
                        className="absolute top-1 right-1 bg-pink-50 text-black text-[14px] font-bold rounded-full w-4 h-4 flex items-center justify-center shadow-lg"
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

      {/* Mobile Search Modal - UNTOUCHED */}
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
                      value={search}
                    className="bg-transparent outline-none w-full text-sm placeholder-gray-400"
                      onChange={(e) => setSearch(e.target.value)}
                    onFocus={() => setSearchFocused(true)}
                      onKeyDown={(e) => {
                        if (e.key === "Enter") openSearchResults();
                      }}
                    autoFocus
                  />
                </div>
                  {searchFocused && searchSuggestions.length > 0 && (
                    <div className="mt-2 overflow-hidden rounded-xl border border-gray-200 bg-white text-left shadow-xl">
                      {searchSuggestions.map((product) => (
                        <button
                          key={product._id}
                          type="button"
                          onMouseDown={() => openSearchResults(product.name)}
                          className="flex w-full items-center justify-between px-4 py-3 hover:bg-gray-50"
                        >
                          <span className="truncate text-sm font-semibold text-gray-900">{product.name}</span>
                          <FaSearch className="ml-3 shrink-0 text-xs text-gray-400" />
                        </button>
                      ))}
                    </div>
                  )}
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

      {/* Mobile Menu Drawer - UNTOUCHED */}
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
                    <div
                      onClick={() => {
                        setVisible(false);
                        navigate("/profile");
                      }}
                      className="w-10 h-10 rounded-full overflow-hidden border-2 border-white/20 cursor-pointer"
                    >
                      <img
                        src={getProfileImage()}
                        alt="Profile"
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div>
                      <p className="text-sm text-white">Welcome back!</p>
                      <p className="font-semibold text-white">
                        {user ? `${user.firstName} ${user.lastName}` : "User"}
                      </p>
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
                      {link.name === 'Home' && <FaHome className="text-lg text-black" />}
                      {link.name === 'Collection' && <FaThLarge className="text-lg text-black" />}
                      {link.name === 'About Us' && <FaInfoCircle className="text-lg text-black" />}
                      {link.name === 'Contact' && <FaEnvelope className="text-lg text-black" />}
                      {link.name === 'Avish Product' && <FaStar className="text-lg text-black" />}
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
    </>
  );
};

export default Navbar;
