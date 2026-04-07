import React, { useContext, useEffect, useState } from "react";
import { ShopContext } from "../context/ShopContext";
import { Link } from "react-router-dom";
import { FaRegHeart, FaHeart } from "react-icons/fa";
import { motion, AnimatePresence } from "framer-motion";

const ProductItem = ({ id, image, name, price, discount, oldPrice, saveAmount }) => {
  const {
    currency,
    addToWishlist,
    wishlistItems,
    updateUserWishlist,
  } = useContext(ShopContext);

  const [isLiked, setIsLiked] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [imageError, setImageError] = useState(false);
  const [showHeartBurst, setShowHeartBurst] = useState(false);

  // Calculate save amount if not provided
  const finalSaveAmount = saveAmount || (oldPrice > price ? oldPrice - price : 0);
  const finalDiscount = discount || (oldPrice > price ? Math.round(((oldPrice - price) / oldPrice) * 100) : 0);

  useEffect(() => {
    setIsLiked(wishlistItems.includes(id));
  }, [wishlistItems, id]);

  const handleLikeToggle = async (e) => {
    e.preventDefault();
    e.stopPropagation();
    
    if (!isLiked) {
      setShowHeartBurst(true);
      setTimeout(() => setShowHeartBurst(false), 600);
      const success = await addToWishlist(id);
      if (success) setIsLiked(true);
    } else {
      const success = await updateUserWishlist(id);
      if (success) setIsLiked(false);
    }
  };

  const truncateByWord = (str, limit) => {
    if (!str) return "";
    if (str.length <= limit) return str;
    return str.substring(0, limit).trim() + "...";
  };

  // Animation variants
  const cardVariants = {
    initial: { scale: 1, y: 0 },
    hover: { 
      scale: 1.02,
      y: -6,
      transition: {
        type: "spring",
        stiffness: 350,
        damping: 18
      }
    }
  };

  const badgeVariants = {
    initial: { scale: 0, rotate: -180, opacity: 0 },
    animate: { 
      scale: 1, 
      rotate: 0,
      opacity: 1,
      transition: {
        type: "spring",
        stiffness: 500,
        damping: 22,
        delay: 0.1
      }
    }
  };

  const buttonVariants = {
    initial: { scale: 1 },
    hover: { scale: 1.12 },
    tap: { scale: 0.88 }
  };

  const imageVariants = {
    initial: { scale: 1 },
    hover: { scale: 1.08 }
  };

  const heartBurstVariants = {
    initial: { scale: 0, opacity: 0 },
    animate: { 
      scale: 2.5, 
      opacity: [0, 1, 0],
      transition: { duration: 0.5, ease: "easeOut" }
    }
  };

  const particleVariants = {
    initial: { scale: 0, y: 0, x: 0, opacity: 0 },
    animate: (custom) => ({
      scale: [0, 1.2, 0],
      x: custom.x,
      y: custom.y,
      opacity: [0, 1, 0],
      transition: { duration: 0.6, ease: "easeOut" }
    })
  };

  const particles = [
    { x: -20, y: -15 }, { x: 20, y: -15 }, { x: -15, y: -25 }, 
    { x: 15, y: -25 }, { x: 0, y: -30 }, { x: -25, y: -5 }, 
    { x: 25, y: -5 }, { x: -10, y: -35 }, { x: 10, y: -35 }
  ];

  return (
    <motion.div
      variants={cardVariants}
      initial="initial"
      whileHover="hover"
      onHoverStart={() => setIsHovered(true)}
      onHoverEnd={() => setIsHovered(false)}
      className="relative group"
    >
      <Link
        to={`/product/${id}`}
        className="block bg-white rounded-xl overflow-hidden shadow-md hover:shadow-2xl transition-all duration-300 relative"
      >
        {/* IMAGE AREA */}
        <div className="relative bg-gradient-to-br from-gray-50 to-gray-100 overflow-hidden h-[240px] sm:h-[280px] flex items-center justify-center">
          {/* Main Image */}
          <AnimatePresence mode="wait">
            {!imageError ? (
              <motion.img
                key={isHovered ? 'hover' : 'default'}
                variants={imageVariants}
                initial="initial"
                animate={isHovered ? "hover" : "initial"}
                transition={{ duration: 0.4, ease: "easeOut" }}
                src={isHovered && image?.length > 1 ? image[1] : image[0]}
                alt={name}
                className="w-full h-full object-contain p-3"
                onError={() => setImageError(true)}
                loading="lazy"
              />
            ) : (
              <div className="w-full h-full flex items-center justify-center bg-gray-200">
                <span className="text-gray-400 text-sm">Image not available</span>
              </div>
            )}
          </AnimatePresence>

          {/* Image indicator dots */}
          {image?.length > 1 && !imageError && (
            <div className="absolute bottom-3 left-1/2 transform -translate-x-1/2 flex gap-1.5 z-10">
              <motion.span 
                animate={{ 
                  width: !isHovered ? 16 : 6,
                  backgroundColor: !isHovered ? '#84B179' : '#CBD5E0'
                }}
                className="h-1.5 rounded-full transition-all"
              />
              <motion.span 
                animate={{ 
                  width: isHovered ? 16 : 6,
                  backgroundColor: isHovered ? '#84B179' : '#CBD5E0'
                }}
                className="h-1.5 rounded-full transition-all"
              />
            </div>
          )}

          {/* ===== DISCOUNT BADGE - TOP LEFT ===== */}
          {finalDiscount > 0 && (
            <motion.div
              variants={badgeVariants}
              initial="initial"
              animate="animate"
              className="absolute top-3 left-3 z-10"
            >
              <div className="bg-green-100 text-green-700 text-xs sm:text-sm font-bold px-2 py-1 rounded-lg shadow-lg">
                Save{finalDiscount}%
              </div>
            </motion.div>
          )}

          {/* Wishlist Button */}
          <motion.button
            variants={buttonVariants}
            initial="initial"
            whileHover="hover"
            whileTap="tap"
            onClick={handleLikeToggle}
            className="absolute top-3 right-3 z-20 bg-white/95 backdrop-blur-sm hover:bg-white p-2.5 rounded-full shadow-lg transition-all"
          >
            <AnimatePresence mode="wait">
              {isLiked ? (
                <motion.div
                  key="liked"
                  initial={{ scale: 0, rotate: -180 }}
                  animate={{ scale: 1, rotate: 0 }}
                  exit={{ scale: 0, rotate: 180 }}
                  transition={{ type: "spring", stiffness: 500, damping: 20 }}
                >
                  <FaHeart size={16} className="text-red-500 drop-shadow-sm" />
                </motion.div>
              ) : (
                <motion.div
                  key="unliked"
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  exit={{ scale: 0 }}
                  transition={{ type: "spring", stiffness: 500, damping: 20 }}
                >
                  <FaRegHeart size={16} className="text-gray-600 hover:text-red-400 transition-colors" />
                </motion.div>
              )}
            </AnimatePresence>
          </motion.button>

          {/* Heart Burst Animation */}
          <AnimatePresence>
            {showHeartBurst && (
              <>
                <motion.div
                  variants={heartBurstVariants}
                  initial="initial"
                  animate="animate"
                  exit="initial"
                  className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 z-30 pointer-events-none"
                >
                  <FaHeart size={32} className="text-red-500 opacity-80" />
                </motion.div>
                {particles.map((particle, i) => (
                  <motion.div
                    key={i}
                    custom={particle}
                    variants={particleVariants}
                    initial="initial"
                    animate="animate"
                    exit="initial"
                    className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 z-30 pointer-events-none"
                  >
                    <FaHeart size={8} className="text-pink-400" />
                  </motion.div>
                ))}
              </>
            )}
          </AnimatePresence>

          {/* Quick View Overlay on Hover */}
          <AnimatePresence>
            {isHovered && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="absolute inset-0 bg-black/40 flex items-center justify-center z-10"
              >
                <motion.button
                  initial={{ y: 20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  exit={{ y: 20, opacity: 0 }}
                  className="bg-white text-gray-800 text-sm font-medium px-4 py-2 rounded-full shadow-lg hover:bg-gray-100 transition-colors"
                  onClick={(e) => {
                    e.preventDefault();
                  }}
                >
                  Quick View
                </motion.button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* INFO AREA */}
        <div className="px-3 py-3 bg-white">
          {/* Product Name */}
          <h3 className="text-lg font-medium text-gray-800 leading-tight line-clamp-2">
            {truncateByWord(name, 45)}
          </h3>

          {/* Price Section - Single line with space-between */}
          <div className="mt-2 flex items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <span className="text-lg font-bold text-gray-900">
                {currency}{price}
              </span>

              {oldPrice > 0 && oldPrice > price && (
                <span className="text-sm text-gray-400 line-through">
                  {currency}{oldPrice}
                </span>
              )}
            </div>

            {/* Save Badge - Bottom Right aligned with heart position */}
            {finalSaveAmount > 0 && (
              <motion.div
                variants={badgeVariants}
                initial="initial"
                animate="animate"
                className="z-10"
              >
                <div className="bg-green-100 text-green-700 text-xs font-semibold px-2 py-0.5 rounded-md">
                  Save {currency}{finalSaveAmount}
                </div>
              </motion.div>
            )}
          </div>
        </div>
      </Link>

      <style jsx>{`
        .line-clamp-2 {
          display: -webkit-box;
          -webkit-line-clamp: 2;
          -webkit-box-orient: vertical;
          overflow: hidden;
        }
      `}</style>
    </motion.div>
  );
};

export default ProductItem;