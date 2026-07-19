import React, { useContext, useEffect } from "react";
import { ShopContext } from "../context/ShopContext";
import Title from "../components/Title";
import { Link } from "react-router-dom";
import WishListProductItem from "../components/WishListProductItem";
import { Heart } from "lucide-react";

const Wishlist = () => {
  const { wishlistItems, products, getUserWishlist, token } =
    useContext(ShopContext);

  useEffect(() => {
    if (token) {
      getUserWishlist(token);
    }
  }, [token]);

  const filteredProducts = products.filter((product) =>
    wishlistItems.includes(product._id)
  );

  return (
    <div className="border-t min-h-[80vh] mt-16 sm:px-[5vw] md:px-[7vw] lg:px-[8vw] pt-10">

      {filteredProducts.length > 0 ? (
        <>
          <div className="text-2xl mb-6">
            <Title text1="YOUR" text2="WISHLIST" />
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3">
            {filteredProducts.map((product) => (
              <WishListProductItem
                key={product._id}
                id={product._id}
                image={product.image}
                name={product.name}
                price={product.price}
                discount={product.discount || 0}
                oldPrice={product.oldPrice || 0}
              />
            ))}
          </div>
        </>
      ) : (
        <div className="flex flex-col items-center justify-center min-h-[70vh] text-center">

          <div className="w-20 h-20 rounded-full bg-gray-100 flex items-center justify-center mb-6">
            <Heart size={38} className="text-gray-400" />
          </div>

          <h2 className="text-2xl font-semibold">
            Your wishlist is empty
          </h2>

          <p className="text-gray-500 mt-2 max-w-sm">
            Save your favourite products here. They'll be waiting for you whenever you're ready.
          </p>

          <Link to="/collection">
            <button className="mt-8 bg-black hover:bg-gray-900 text-white px-8 py-3 rounded-md transition">
              Explore Collection
            </button>
          </Link>

        </div>
      )}
    </div>
  );
};

export default Wishlist;