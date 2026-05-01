import { useParams } from "react-router-dom";
import { useEffect, useState, useContext } from "react";
import axios from "axios";
import OrderTracker from "../components/OrderTracker";
import { AvishShopContext } from "../context/AvishShopContext";

const OrderDetails = () => {
  const { id } = useParams();
  const [order, setOrder] = useState(null);
  const token = localStorage.getItem("token");
  const { backendUrl } = useContext(AvishShopContext);

  useEffect(() => {
    axios.get(
      `${backendUrl}/api/avish-orders/orderDetails-avish/${id}`,
      { headers: { Authorization: `Bearer ${token}` } }
    ).then(res => setOrder(res.data.order));
  }, []);

  if (!order) return null;

  return (
    <div className="min-h-screen bg-gray-100 p-4">
      <div className="max-w-3xl mx-auto bg-white rounded-xl shadow p-6">
        <h2 className="text-xl font-bold mb-4">Order Details</h2>

        <p><b>Order ID:</b> {order._id}</p>
        <p><b>Payment:</b> {order.paymentMethod}</p>
        <p><b>Total:</b> ₹{order.amount}</p>

        <hr className="my-4" />

        {order.items.map(item => (
          <div key={item._id} className="flex gap-4 mb-4">
            <img src={item.image} className="w-20 h-20 rounded" />
            <div>
              <h3 className="font-semibold">{item.name}</h3>
              <p>Size: {item.size} | Qty: {item.quantity}</p>
              <p>₹{item.price}</p>
            </div>
          </div>
        ))}

        <OrderTracker status={order.items[0].status} />

        <a
          href={`${backendUrl}/api/avish-orders/invoice/${order._id}`}
          className="inline-block mt-6 bg-black text-white px-6 py-2 rounded"
        >
          Download Invoice
        </a>
      </div>
    </div>
  );
};

export default OrderDetails;