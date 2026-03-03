import React, { useContext, useEffect, useState } from "react";
import { ShopContext } from "../context/ShopContext";
import { Link } from "react-router-dom";
import { FaRegHeart, FaHeart } from "react-icons/fa";

const ProductItem = ({ id, image, name, price, discount, oldPrice }) => {
  const {
    currency,
    addToWishlist,
    wishlistItems,
    updateUserWishlist,
  } = useContext(ShopContext);

  const [isLiked, setIsLiked] = useState(false);

  useEffect(() => {
    setIsLiked(wishlistItems.includes(id));
  }, [wishlistItems, id]);

  const handleLikeToggle = async (e) => {
    e.preventDefault();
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

  return (
    <Link
      to={`/product/${id}`}
      className="
        group block bg-white rounded-xl overflow-hidden
        transition duration-300 hover:shadow-xl
      "
    >
      {/* IMAGE AREA */}
      <div className="relative bg-gray-100 overflow-hidden">

        <img
          src={image[0]}
          alt={name}
          className="
            w-full
            h-[220px]        /* mobile */
            sm:h-[260px]
            md:h-[300px]
            lg:h-[340px]
            object-contain
            transition-transform duration-500
            group-hover:scale-105
          "
        />

        {/* Discount Badge */}
        {discount > 0 && (
          <span className="
            absolute top-2 left-2
            bg-green-500 text-white
            text-[10px] sm:text-xs
            font-semibold px-2 py-1
            rounded-md shadow
          ">
            {discount}% OFF
          </span>
        )}

        {/* Wishlist Button */}
        <button
          onClick={handleLikeToggle}
          className="
            absolute top-2 right-2
            bg-white/90 hover:bg-white
            p-1.5 sm:p-2
            rounded-full shadow-md transition
          "
        >
          {isLiked ? (
            <FaHeart size={14} className="text-red-500" />
          ) : (
            <FaRegHeart size={14} className="text-gray-600" />
          )}
        </button>
      </div>

      {/* INFO AREA */}
      <div className="px-3 sm:px-4 py-3 sm:py-4">

        <p className="
          text-xs sm:text-sm
          font-medium text-gray-800
          leading-snug line-clamp-2
          min-h-[36px]
        ">
          {truncateByWord(name, 45)}
        </p>

        <div className="mt-1.5 sm:mt-2 flex items-center gap-2">
          <span className="text-sm sm:text-base font-semibold text-black">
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
  );
};

export default ProductItem;