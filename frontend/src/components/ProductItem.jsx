import React, { useContext, useEffect, useState } from "react";
import { ShopContext } from "../context/ShopContext";
import { Link } from "react-router-dom";
import { FaRegHeart, FaHeart } from "react-icons/fa";
import { motion } from "framer-motion";

const ProductItem = ({ id, image, name, price, discount, oldPrice }) => {
  const {
    currency,
    addToWishlist,
    wishlistItems,
    updateUserWishlist,
  } = useContext(ShopContext);

  const [isLiked, setIsLiked] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [imageError, setImageError] = useState(false);

  useEffect(() => {
    setIsLiked(wishlistItems.includes(id));
  }, [wishlistItems, id]);

  const handleLikeToggle = async (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (!isLiked) {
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
      y: -5,
      transition: {
        type: "spring",
        stiffness: 400,
        damping: 17
      }
    }
  };

  const badgeVariants = {
    initial: { scale: 0, rotate: -180 },
    animate: { 
      scale: 1, 
      rotate: 0,
      transition: {
        type: "spring",
        stiffness: 500,
        damping: 20
      }
    }
  };

  const buttonVariants = {
    initial: { scale: 1 },
    hover: { scale: 1.1 },
    tap: { scale: 0.9 }
  };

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
        className="block bg-white border border-gray-400 overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300"
      >
        {/* IMAGE AREA */}
        <div className="relative bg-gradient-to-br from-gray-50 to-gray-100 overflow-hidden">
          {/* Main Image - Changes on hover */}
          {!imageError ? (
            <motion.img
              key={isHovered ? 'hover' : 'default'}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.5 }}
              src={isHovered && image.length > 1 ? image[1] : image[0]}
              alt={name}
              className="w-full h-full object-contain p-2 sm:p-4"
              onError={() => setImageError(true)}
              loading="lazy"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center bg-gray-200">
              <span className="text-gray-400 text-xs">Image not available</span>
            </div>
          )}

          {/* Image indicator dots */}
          {image && image.length > 1 && !imageError && (
            <div className="absolute bottom-2 left-1/2 transform -translate-x-1/2 flex gap-1 z-10">
              <span className={`w-1.5 h-1.5 rounded-full transition-all ${
                !isHovered ? 'bg-black w-3' : 'bg-gray-400'
              }`} />
              <span className={`w-1.5 h-1.5 rounded-full transition-all ${
                isHovered ? 'bg-black w-3' : 'bg-gray-400'
              }`} />
            </div>
          )}

          {/* Discount Badge */}
          {discount > 0 && (
            <motion.div
              variants={badgeVariants}
              initial="initial"
              animate="animate"
              className="absolute top-2 left-2 z-10"
            >
              <div className="relative">
                <div className="bg-gradient-to-r from-green-500 to-green-600 text-white text-[10px] sm:text-xs font-bold px-2 py-1 rounded-lg shadow-lg">
                  {discount}% OFF
                </div>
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
            className="absolute top-2 right-2 z-20 bg-white/90 backdrop-blur-sm hover:bg-white p-2 rounded-full shadow-lg transition-all"
          >
            {isLiked ? (
              <FaHeart size={14} className="text-red-500" />
            ) : (
              <FaRegHeart size={14} className="text-gray-600" />
            )}
          </motion.button>
        </div>

        {/* INFO AREA */}
        <div className="px-2 sm:px-3 py-2 sm:py-3 bg-white">
          {/* Product Name */}
          <h3 className="text-xs sm:text-sm font-medium text-gray-800 leading-tight line-clamp-2 min-h-[32px] sm:min-h-[40px]">
            {truncateByWord(name, 40)}
          </h3>

          {/* Price Section */}
          <div className="mt-1 sm:mt-2 flex items-center gap-1.5 sm:gap-2">
            <span className="text-sm sm:text-base font-bold text-black">
              {currency}{price}
            </span>

            {oldPrice > 0 && (
              <span className="text-xs sm:text-sm text-gray-400 line-through">
                {currency}{oldPrice}
              </span>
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