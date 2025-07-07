


import { toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import React, { useContext, useEffect, useState } from "react";
import { ShopContext } from "../context/ShopContext";
import { Link, useParams } from "react-router-dom";
import { FaCartPlus, FaRegHeart, FaHeart, FaStar } from "react-icons/fa"; // Import icons

const ProductItem = ({ id, image, name, price,discount,oldPrice }) => {
  const {products,currency,addToCart,navigate,addToWishlist, wishlistItems,updateUserWishlist } =useContext(ShopContext)
  const {productId}=useParams();
  const [productData,setProductData]=useState(false)
  // const [isLiked, setIsLiked] = useState(false);
  const [isLiked, setIsLiked] = useState(wishlistItems.includes(id));

  const [imageForCart,setImageForCart]=useState('')
    const [size,setSize]=useState('')
  
    const fetchProductData=async()=>{
        products.map((item)=>{
            if(item._id===productId){
                setProductData(item)
                setImageForCart(item.image[0])
                return null;
            }
        })
    }
  
    useEffect(()=>{
      fetchProductData()
    },[productId,products])

    useEffect(() => {
      setIsLiked(wishlistItems.includes(id));
      
    }, [wishlistItems, id]);

    const truncateByWord = (str, limit) => {
      if (str.length <= limit) return str;
      const trimmedStr = str.substring(0, limit);
      const lastSpaceIndex = trimmedStr.lastIndexOf(" ");
      return trimmedStr.substring(0, lastSpaceIndex) + "...";
    };


    const handleLikeToggle = async () => {
       if (!isLiked) {
         const success = await addToWishlist(id);
         if (success) setIsLiked(true);
       } else {
         const success = await updateUserWishlist(id);
         if (success) setIsLiked(false);
       }
    };

    

  return (
    <div className="relative py-1">
      {/* Discount Label */}
      {discount > 0 && (
         <span className="absolute top-2 left-2 bg-green-100 text-green-600 text-[8px] xl:text-xs font-semibold px-2 py-1 rounded">
           {discount}% off
         </span>
       )}


      {/* Wishlist Icon */}
      <span className="absolute top-2 right-2 text-gray-500 cursor-pointer" onClick={handleLikeToggle} >
        {isLiked ? <FaHeart size={18} className="text-red-500" /> : <FaRegHeart size={18} />}
     </span>
     

      {/* Product Image */}
      <Link className="text-gray-700 cursor-pointer" to={`/product/${id}`}>
        <div className="overflow-hidden ">
          <img
            src={image[0]}
            className="w-full object-cover"
            alt={name}
          />
        </div>

        {/* Product Info */}
        {/* <p className="pt-3 pb-1 text-xs p-2 text-black">{name}</p> */}
        <p className=" text-xs pt-2 pl-2 text-black">
          {truncateByWord(name, 25)}
        </p>
        <div className="flex items-center justify-between px-2 py-1">
        <p className="text-sm font-medium">
            {currency}{price}{" "}
            {oldPrice >0 && (
                <span className="text-gray-400 line-through text-sm pl-2"> {currency}{oldPrice}</span>
            )}
        </p>


          {/* Star Rating */}
          {/* <div className="flex items-center text-yellow-500 text-xs">
            <FaStar size={12} /> <span className="ml-1 text-gray-600">4.9</span>
          </div> */}
        </div>
      </Link>

    </div>
  );
};

export default ProductItem;
