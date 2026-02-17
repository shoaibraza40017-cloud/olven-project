import React, { useContext, useEffect, useState } from "react";
import { ShopContext } from "../context/ShopContext";
import Title from "../components/Title";
import axios from "axios";

const Orders = () => {
  const { currency, token, backendUrl } = useContext(ShopContext);
  const [orders, setOrders] = useState([]);

  const loadOrders = async () => {
    if (!token) return;

    const res = await axios.post(
      `${backendUrl}/api/order/userorders`,
      {},
      { headers: { token } }
    );

    if (res.data?.success) {
      setOrders(Array.isArray(res.data.orders) ? res.data.orders : []);
    }
  };

  useEffect(() => {
    loadOrders();
  }, [token]);

  return (
    <div className="px-4 sm:px-[5vw] md:px-[7vw] lg:px-[8vw] pt-10 border-t">
      <div className="text-2xl mb-6">
        <Title text1="MY" text2="ORDERS" />
      </div>

      {orders.length === 0 ? (
        <p className="text-center text-gray-500 mt-10">
          No orders found.
        </p>
      ) : (
        orders.map((order) => {
          const address =
            typeof order.address === "string"
              ? JSON.parse(order.address)
              : order.address || {};

          return (
            <div
              key={order.id}
              className="mb-8 border rounded-lg shadow-sm bg-white"
            >
              {/* HEADER */}
              <div className="flex justify-between px-4 py-3 bg-gray-100 text-sm">
                <p><b>Order ID:</b> #{order.id}</p>
                <p>
                  Placed on:{" "}
                  {order.date
                    ? new Date(order.date).toLocaleDateString()
                    : "-"}
                </p>
              </div>

              {/* ITEMS */}
              {(order.items || []).length === 0 ? (
                <p className="p-4 text-gray-500">
                  No items found in this order
                </p>
              ) : (
                (order.items || []).map((item, index) => (
                  <div
                    key={index}
                    className="flex flex-col sm:flex-row gap-5 p-4 border-b"
                  >
                    {/* IMAGE */}
                    <img
                      src={item.image?.[0]}
                      className="w-24 h-24 object-cover rounded"
                      alt={item.name}
                    />

                    {/* DETAILS */}
                    <div className="flex-1">
                      <p className="font-semibold text-lg">
                        {item.name}
                      </p>

                      <p className="text-gray-600 mt-1">
                        {currency}
                        {(item.price || 0) * (item.quantity || 1)}
                      </p>

                      <p className="text-sm text-gray-500 mt-1">
                        Size: {item.size || "-"} | Qty:{" "}
                        {item.quantity || 1}
                      </p>

                      <span
                        className={`inline-block mt-2 px-2 py-1 text-xs rounded text-white ${
                          order.status === "Delivered"
                            ? "bg-green-600"
                            : order.status === "Cancelled"
                            ? "bg-red-600"
                            : "bg-yellow-500"
                        }`}
                      >
                        {order.status}
                      </span>
                    </div>

                    {/* PAYMENT */}
                    <div className="text-right">
                      <p className="text-sm text-gray-500">
                        Payment
                      </p>
                      <p className="font-semibold">
                        {order.payment_method || "N/A"}
                      </p>
                    </div>
                  </div>
                ))
              )}

              {/* FOOTER */}
              <div className="p-4 bg-gray-50 text-sm">
                <p className="font-semibold mb-1">
                  Delivery Address
                </p>
                <p className="text-gray-600">
                  {address.firstName || ""} {address.lastName || ""},
                  {address.street || ""}, {address.city || ""},{" "}
                  {address.state || ""} - {address.zipcode || ""}
                </p>

                <p className="mt-2">
                  <b>Total Amount:</b> {currency}{order.amount}
                </p>
              </div>
            </div>
          );
        })
      )}
    </div>
  );
};

export default Orders;
