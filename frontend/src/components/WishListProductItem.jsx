import React, { useContext, useState } from "react";
import { ShopContext } from "../context/ShopContext";
import { Link } from "react-router-dom";
import { FaHeart, FaRegHeart, FaStar } from "react-icons/fa";

const WishListProductItem = ({ id, image, name, price, discount, oldPrice }) => {
  const { currency ,addToWishlist, wishlistItems,updateUserWishlist} = useContext(ShopContext);
    const [isLiked, setIsLiked] = useState(wishlistItems.includes(id));
  

     const truncateByWord = (str, limit) => {
      if (str.length <= limit) return str;
      const trimmedStr = str.substring(0, limit);
      const lastSpaceIndex = trimmedStr.lastIndexOf(" ");
      return trimmedStr.substring(0, lastSpaceIndex) + "...";
    };


  const handleLikeToggle = () => {
    setIsLiked(!isLiked);
    if (!isLiked) {
      addToWishlist(id);
    } else {
      updateUserWishlist(id);
    }
  };

  return (
    <div className="relative">
      {/* Discount Label */}
      {discount > 0 && (
        <span className="absolute top-2 left-2 bg-green-100 text-green-600 text-[8px] xl:text-xs font-semibold px-2 py-1 rounded">
          {discount}% off
        </span>
      )}

      <button
  type="button"
  aria-label={isLiked ? "Remove from wishlist" : "Add to wishlist"}
  onClick={(e) => {
  e.preventDefault();
  handleLikeToggle();
}}
  className="absolute top-2 right-2 z-20 bg-white border border-gray-300 p-2 rounded-full shadow-md hover:bg-gray-100 transition"
>
  {isLiked ? (
    <FaHeart className="text-red-500 text-lg xl:text-xl" />
  ) : (
    <FaRegHeart className="text-lg xl:text-xl" />
  )}
</button>

      {/* Product Image */}
      <Link className="text-gray-700 cursor-pointer" to={`/product/${id}`}>
        <div className="overflow-hidden">
          <img
            src={image[0]}
            className="w-full object-cover"
            alt={name}
          />
        </div>

        {/* Product Info */}
        <p className="text-xs x:text-sm pt-1 px-2">
        {/* {name} */}
         {truncateByWord(name, 25)}
        </p>
        <div className="flex items-center justify-between px-2 py-1">
          <p className="text-sm font-medium">
            {currency}{price}{" "}
            {oldPrice > 0 && (
              <span className="text-gray-400 line-through text-sm pl-2">
                {currency}{oldPrice}
              </span>
            )}
          </p>

          
        </div>
      </Link>
    </div>
  );
};

export default WishListProductItem;
