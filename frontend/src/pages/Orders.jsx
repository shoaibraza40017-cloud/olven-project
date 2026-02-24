import React, { useContext, useEffect, useState } from "react";
import { ShopContext } from "../context/ShopContext";
import Title from "../components/Title";
import { toast } from "react-toastify";
import axios from "axios";

const Orders = () => {
  const { currency, token, backendUrl, delivery_fee } =
    useContext(ShopContext);

  const trackingStages = [
    "OrderPlaced",
    "Packing",
    "Shipped",
    "OutForDelivery",
    "Delivered",
  ];

  const [orders, setOrders] = useState([]);

  // ================= LOAD ORDERS =================
  const loadOrderData = async () => {
    try {
      if (!token) return;

      const res = await axios.post(
        backendUrl + "/api/order/userorders",
        {},
        {
          headers: {
            Authorization: `Bearer ${token}`, // ✅ FIX
          },
        }
      );

      if (res.data.success) {
        setOrders(res.data.orders.reverse());
      }
    } catch (error) {
      console.log(error);
      toast.error("Failed to load orders");
    }
  };

  // ================= CANCEL ITEM =================
  const cancelOrderHandler = async (orderId, itemId, status, size) => {
    try {
      if (status === "Cancelled" || status === "Delivered") {
        toast.error("Item already cancelled or delivered");
        return;
      }

      const res = await axios.post(
        backendUrl + "/api/order/cancel",
        { orderId, itemId, size },
        {
          headers: {
            Authorization: `Bearer ${token}`, // ✅ FIX
          },
        }
      );

      if (res.data.success) {
        toast.success("Item cancelled successfully");
        loadOrderData();
      } else {
        toast.error(res.data.message);
      }
    } catch (error) {
      console.log(error);
      toast.error("Cancel failed");
    }
  };

  useEffect(() => {
    loadOrderData();
  }, [token]);

  return (
    <div className="px-4 sm:px-[5vw] md:px-[7vw] lg:px-[8vw] pt-10 border-t">
      <div className="text-2xl mb-4">
        <Title text1="MY" text2="ORDERS" />
      </div>

      {orders.length === 0 ? (
        <p className="text-center text-gray-500 mt-12">
          No orders found.
        </p>
      ) : (
        orders.map((order) => (
          <div
            key={order._id}
            className="mb-6 border border-gray-300 rounded-lg shadow-sm p-4"
          >
            {/* Order Header */}
            <div className="flex justify-between items-center mb-4">
              <p className="text-sm font-semibold text-gray-700">
                Address: {order.address.street},{" "}
                {order.address.city},{" "}
                {order.address.state},{" "}
                {order.address.zipcode}
              </p>
              <p className="text-sm text-gray-500">
                Placed on:{" "}
                {new Date(order.date).toLocaleDateString()}
              </p>
            </div>

            {/* Items */}
            {order.items.map((item) => (
              <div
                key={item._id + item.size}
                className="py-4 border-t flex flex-col md:flex-row gap-6"
              >
                <div className="flex gap-4 w-full md:w-[35%]">
                  <img
                    src={item.image[0]}
                    alt={item.name}
                    className="w-20 h-20 object-cover rounded"
                  />
                  <div>
                    <p className="font-semibold text-base sm:text-lg">
                      {item.name}
                    </p>

                    <p className="text-sm text-gray-600 mt-1">
                      Price: {currency}
                      {item.price * item.quantity + delivery_fee}
                    </p>

                    <p className="text-sm text-gray-600 mt-1">
                      Quantity: {item.quantity} | Size:{" "}
                      {item.size}
                    </p>

                    <p className="text-sm text-gray-500 mt-2">
                      Payment: {order.paymentMethod}
                    </p>
                  </div>
                </div>

                {/* Status & Cancel */}
                <div className="flex flex-col gap-4 w-full md:w-[65%]">
                  <div className="flex justify-between items-center">
                    <div className="flex items-center gap-2">
                      <span
                        className={`w-3 h-3 rounded-full ${
                          item.status === "Delivered"
                            ? "bg-green-500"
                            : item.status === "Cancelled"
                            ? "bg-red-500"
                            : "bg-yellow-500"
                        }`}
                      ></span>
                      <p className="text-sm">{item.status}</p>
                    </div>

                    {item.status !== "Delivered" &&
                      item.status !== "Cancelled" && (
                        <button
                          onClick={() => {
                            if (
                              window.confirm(
                                "Cancel this item?"
                              )
                            ) {
                              cancelOrderHandler(
                                order._id,
                                item._id,
                                item.status,
                                item.size
                              );
                            }
                          }}
                          className="text-xs text-red-600 border border-red-600 px-3 py-1 rounded hover:bg-red-100"
                        >
                          Cancel Item
                        </button>
                      )}
                  </div>

                  {/* Tracking */}
                  <div className="flex flex-col gap-2">
                    <div className="flex items-center">
                      {trackingStages.map((stage, i) => {
                        const currentIndex =
                          trackingStages.indexOf(item.status);
                        const isCompleted =
                          i <= currentIndex &&
                          item.status !== "Cancelled";

                        return (
                          <div
                            key={i}
                            className="flex items-center flex-1"
                          >
                            <div
                              className={`w-4 h-4 rounded-full border-2 ${
                                item.status === "Cancelled"
                                  ? "bg-red-500 border-red-500"
                                  : isCompleted
                                  ? "bg-green-500 border-green-500"
                                  : "bg-white border-gray-400"
                              }`}
                            ></div>
                            {i <
                              trackingStages.length - 1 && (
                              <div
                                className={`flex-1 h-1 ${
                                  isCompleted
                                    ? "bg-green-500"
                                    : "bg-gray-300"
                                }`}
                              ></div>
                            )}
                          </div>
                        );
                      })}
                    </div>

                    <div className="flex justify-between text-[10px] text-gray-500">
                      {trackingStages.map((stage) => (
                        <span
                          key={stage}
                          className="w-[20%] text-center"
                        >
                          {stage}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ))
      )}
    </div>
  );
};

export default Orders;