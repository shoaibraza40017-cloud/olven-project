import React, { useContext, useEffect, useState } from "react";
import { ShopContext } from "../context/ShopContext";
import Title from "../components/Title";
import { assets } from "../assets/assets";
import CartTotal from "../components/CartTotal";
import CouponInput from "../components/CouponInput";
import { Link } from "react-router-dom";
import { toast } from "react-toastify";

const Cart = () => {
  const {
    products,
    currency,
    cartItems,
    updateQuantity,
    navigate,
    getCartAmount,
  } = useContext(ShopContext);

  const [cartData, setCartData] = useState([]);

  useEffect(() => {
    if (products.length === 0) return;

    const tempData = [];

    for (const productId in cartItems) {
      for (const size in cartItems[productId]) {
        if (cartItems[productId][size] > 0) {
          tempData.push({
            id: productId, // string
            size,
            quantity: cartItems[productId][size],
          });
        }
      }
    }

    setCartData(tempData);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [cartItems, products]);

  const handleCheckout = () => {
    if (getCartAmount() === 0) {
      toast.error("Your cart is empty. Please add items before placing an order.");
    } else {
      navigate("/place-order");
    }
  };

  return (
    <div className="px-4 sm:px-[5vw] md:px-[7vw] lg:px-[8vw] border-t pt-14">
      <div className="text-2xl mb-3">
        <Title text1={"YOUR"} text2={"CART"} />
      </div>

      <div className="flex flex-col sm:flex-row w-full">
        {/* CART ITEMS */}
        <div className="w-full sm:w-1/2">
          {cartData.length > 0 ? (
            cartData.map((item, index) => {
              const productData = products.find(
                (product) => product.id === Number(item.id)
              );

              if (!productData) return null;

              return (
                <div
                  key={index}
                  className="py-4 border-t border-b text-gray-700 grid grid-cols-[4fr_0.5fr_0.5fr] sm:grid-cols-[4fr_2fr_0.5fr] items-center gap-4"
                >
                  <div className="flex items-start gap-6">
                    <Link to={`/product/${productData.id}`}>
                      <img
                        src={productData.image[0]}
                        className="w-16 sm:w-20"
                        alt={productData.name}
                      />
                    </Link>

                    <div>
                      <p className="text-sm sm:text-lg font-medium">
                        {productData.name}
                      </p>

                      <div className="flex items-center gap-5 mt-2">
                        <p>
                          {currency}
                          {productData.price}
                        </p>
                        <p className="px-2 sm:px-3 sm:py-1 border bg-gray-200">
                          {item.size}
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Quantity */}
                  <div className="flex items-center justify-center gap-1">
                    <button
                      onClick={() =>
                        item.quantity > 1 &&
                        updateQuantity(
                          productData.id,
                          item.size,
                          item.quantity - 1
                        )
                      }
                      className="px-2 bg-gray-300 hover:bg-gray-400 rounded"
                    >
                      -
                    </button>

                    <span className="px-3">{item.quantity}</span>

                    <button
                      onClick={() =>
                        updateQuantity(
                          productData.id,
                          item.size,
                          item.quantity + 1
                        )
                      }
                      className="px-2 bg-gray-300 hover:bg-gray-400 rounded"
                    >
                      +
                    </button>
                  </div>

                  {/* Remove */}
                  <img
                    src={assets.bin_icon}
                    className="w-4 sm:w-5 cursor-pointer"
                    onClick={() =>
                      updateQuantity(productData.id, item.size, 0)
                    }
                  />
                </div>
              );
            })
          ) : (
            <h1 className="text-lg">
              Cart is empty
              <Link to="/collection">
                <button className="bg-black text-white ml-4 py-2 px-7 text-sm">
                  Add products
                </button>
              </Link>
            </h1>
          )}
        </div>

        {/* TOTAL */}
        <div className="w-full sm:w-1/2 md:px-10 lg:px-20 mt-10 sm:mt-0">
          <CouponInput />
          <CartTotal />
          <div className="text-end">
            <button
              onClick={handleCheckout}
              className="bg-black text-white py-3 text-sm my-8 px-8"
            >
              PROCEED TO CHECKOUT
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cart;
