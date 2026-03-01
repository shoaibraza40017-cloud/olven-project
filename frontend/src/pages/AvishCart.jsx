import React, { useContext, useEffect, useState } from "react";
import { AvishShopContext } from "../context/AvishShopContext";
import Title from "../components/Title";
import { assets } from "../assets/assets";
import CartTotal from "../components/CartTotal";
import CouponInput from "../components/CouponInput";
import { Link } from "react-router-dom";
import { toast } from "react-toastify";
import axios from "axios";

const AvishCart = () => {
  const {
    products,
    currency,
    cartItems,
    updateQuantity,
    navigate,
    getCartAmount,
    backendUrl,
  } = useContext(AvishShopContext);

  const [cartData, setCartData] = useState([]);
  // const [selectedAddress, setSelectedAddress] = useState("");

  // 🔁 Convert cartItems object → array
  useEffect(() => {
    const tempData = [];

    for (const productId in cartItems) {
      for (const size in cartItems[productId]) {
        const quantity = cartItems[productId][size];
        if (quantity > 0) {
          tempData.push({
            _id: productId,
            size,
            quantity,
          });
        }
      }
    }

    setCartData(tempData);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [cartItems]);

  const handleCheckout = async () => {
  const token = localStorage.getItem("token");
  const selectedAddress = "N/A";

  if (!token) {
    toast.error("Please login to continue checkout");
    localStorage.setItem("redirectAfterLogin", "/avish-cart");
    navigate("/login");
    return;
  }

  if (getCartAmount() === 0) {
    toast.error("Your cart is empty.");
    return;
  }

  try {
    // 1️⃣ Create Razorpay order (backend)
    const { data } = await axios.post(
      `${backendUrl}/api/avish-orders/razorpay-avish`,
      {
        items: cartItems,
        amount: getCartAmount(),
        address: selectedAddress,
      },
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );

    if (!data.success) {
      toast.error("Failed to create order");
      return;
    }

    const razorpayOrder = data.order;

    // 2️⃣ Open Razorpay popup
    const options = {
      key: import.meta.env.VITE_RAZORPAY_KEY_ID,
      amount: razorpayOrder.amount,
      currency: "INR",
      order_id: razorpayOrder.id,

      handler: async function (response) {
        // 3️⃣ VERIFY PAYMENT
        await axios.post(
          `${backendUrl}/api/avish-orders/verifyRazorpay-avish`,
          {
            razorpay_order_id: response.razorpay_order_id,
            razorpay_payment_id: response.razorpay_payment_id,
            razorpay_signature: response.razorpay_signature,
            orderId: razorpayOrder.receipt, // MongoDB order ID
          },
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );

        navigate("/place-avish");
      },
    };

    const rzp = new window.Razorpay(options);
    rzp.open();

  } catch (error) {
    console.error(error);
    toast.error("Checkout failed. Please try again.");
  }
};

  // ⏳ Global loading guard (IMPORTANT)
  // if (Object.keys(cartItems).length > 0 && products.length === 0) {
  //   return (
  //     <div className="pt-32 text-center text-gray-500">
  //       Loading your cart...
  //     </div>
  //   );
  // }

  return (
    <div className="px-4 sm:px-[5vw] md:px-[7vw] lg:px-[8vw] border-t pt-20">
      <div className="text-2xl mb-3">
        <Title text1={"AVISH"} text2={"CART"} />
      </div>

      <div className="flex flex-col sm:flex-row w-full">
        {/* CART ITEMS */}
        <div className="w-full sm:w-1/2">
          {cartData.length > 0 ? (
            cartData.map((item, index) => {
              const productData = products.find(
                (product) => product._id === item._id
              );

              // ⏳ Safe fallback (never hide silently)
              if (!productData) {
                return (
                  <div
                    key={index}
                    className="py-4 border-b text-gray-400"
                  >
                    Loading product...
                  </div>
                );
              }

              return (
                <div
                  key={index}
                  className="py-4 border-t border-b text-gray-700 grid grid-cols-[4fr_0.5fr_0.5fr] sm:grid-cols-[4fr_2fr_0.5fr] items-center gap-4"
                >
                  <div className="flex items-start gap-6">
                    <Link to={`/avish-product/${productData._id}`}>
                      <img
                        src={productData.image?.[0]}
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

                  {/* QUANTITY */}
                  <div className="flex items-center justify-center gap-1 py-1 rounded">
                    <button
                      onClick={() =>
                        item.quantity > 1 &&
                        updateQuantity(
                          item._id,
                          item.size,
                          item.quantity - 1
                        )
                      }
                      className="px-2 bg-gray-300 hover:bg-gray-400 rounded"
                    >
                      -
                    </button>

                    <span className="px-2 sm:px-3">
                      {item.quantity}
                    </span>

                    <button
                      onClick={() =>
                        updateQuantity(
                          item._id,
                          item.size,
                          item.quantity + 1
                        )
                      }
                      className="px-2 bg-gray-300 hover:bg-gray-400 rounded"
                    >
                      +
                    </button>
                  </div>

                  {/* REMOVE */}
                  <img
                    src={assets.bin_icon}
                    className="w-4 mr-4 sm:w-5 cursor-pointer"
                    onClick={() =>
                      updateQuantity(item._id, item.size, 0)
                    }
                    alt="remove"
                  />
                </div>
              );
            })
          ) : (
            <h1>
              Cart is empty
              <Link to="/avish">
                <button className="bg-black text-white ml-4 py-2 px-7 text-sm">
                  Add Avish Products
                </button>
              </Link>
            </h1>
          )}
        </div>

        {/* CART TOTAL */}
        <div className="w-full sm:w-1/2 px-0 md:px-10 lg:px-20 mt-10 sm:mt-0">
          <CouponInput />
          <CartTotal />
          <div className="w-full text-end">
            <button
              onClick={() => navigate("/checkout")}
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

export default AvishCart;