import React, { useContext, useEffect, useState } from "react";
import { AvishShopContext } from "../context/AvishShopContext";
import Title from "../components/Title";
import { assets } from "../assets/assets";
import CartTotal from "../components/CartTotal";
import CouponInput from "../components/CouponInput";
import { Link } from "react-router-dom";

const AvishCart = () => {
  const {
    products,
    currency,
    cartItems,
    updateQuantity,
    navigate,
  } = useContext(AvishShopContext);

  const [cartData, setCartData] = useState([]);

  // ✅ Convert cartItems object → flat array
  useEffect(() => {
    const temp = [];

    for (const productKey in cartItems) {
      for (const size in cartItems[productKey]) {
        const qty = cartItems[productKey][size];
        if (qty > 0) {
          temp.push({
            productKey, // parentId OR _id
            size,
            quantity: qty,
          });
        }
      }
    }

    setCartData(temp);
  }, [cartItems]);

  return (
    <div className="px-4 sm:px-[5vw] md:px-[7vw] lg:px-[8vw] border-t pt-20">
      <div className="text-2xl mb-3">
        <Title text1="AVISH" text2="CART" />
      </div>

      <div className="flex flex-col sm:flex-row w-full">
        {/* CART ITEMS */}
        <div className="w-full sm:w-1/2">
          {cartData.length === 0 && (
            <h1 className="text-gray-600">
              Cart is empty
              <Link to="/avish">
                <button className="bg-black text-white ml-4 py-2 px-7 text-sm">
                  Add Avish Products
                </button>
              </Link>
            </h1>
          )}

          {cartData.map((item, index) => {
            // ✅ CORRECT PRODUCT MATCH
            const product = products.find(
              (p) => (p.parentId || p._id) === item.productKey
            );

            if (!product) {
              return (
                <div
                  key={index}
                  className="py-4 border-b text-red-500"
                >
                  Product not available
                </div>
              );
            }

            return (
              <div
                key={index}
                className="py-4 border-t border-b grid grid-cols-[4fr_0.5fr_0.5fr] sm:grid-cols-[4fr_2fr_0.5fr] gap-4 items-center"
              >
                <div className="flex gap-6">
                  <Link to={`/avish-product/${product._id}`}>
                    <img
                      src={product.image?.[0]}
                      alt={product.name}
                      className="w-16 sm:w-20"
                    />
                  </Link>

                  <div>
                    <p className="font-medium">{product.name}</p>
                    <div className="flex gap-4 mt-2">
                      <p>
                        {currency}
                        {product.price}
                      </p>
                      <p className="px-2 border bg-gray-200">
                        {item.size}
                      </p>
                    </div>
                  </div>
                </div>

                {/* QUANTITY */}
                <div className="flex items-center gap-2">
                  <button
                    onClick={() =>
                      item.quantity > 1 &&
                      updateQuantity(
                        item.productKey,
                        item.size,
                        item.quantity - 1
                      )
                    }
                    className="px-2 bg-gray-300 rounded"
                  >
                    -
                  </button>

                  <span>{item.quantity}</span>

                  <button
                    onClick={() =>
                      updateQuantity(
                        item.productKey,
                        item.size,
                        item.quantity + 1
                      )
                    }
                    className="px-2 bg-gray-300 rounded"
                  >
                    +
                  </button>
                </div>

                {/* REMOVE */}
                <img
                  src={assets.bin_icon}
                  alt="remove"
                  className="w-4 cursor-pointer"
                  onClick={() =>
                    updateQuantity(item.productKey, item.size, 0)
                  }
                />
              </div>
            );
          })}
        </div>

        {/* CART TOTAL */}
        <div className="w-full sm:w-1/2 px-0 md:px-10 lg:px-20 mt-10 sm:mt-0">
          <CouponInput />
          <CartTotal />
          <div className="text-end">
            <button
              onClick={() => navigate("/checkout")}
              className="bg-black text-white py-3 px-8 my-8"
            >
              PROCEED TO CHECKOUT
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AvishCart;