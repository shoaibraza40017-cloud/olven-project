import { useEffect, useState, useContext } from "react";
import axios from "axios";
import OrderCard from "../components/OrderCard";
import SkeletonOrder from "../components/SkeletonOrder";
import { useNavigate } from "react-router-dom";
import { AvishShopContext } from "../context/AvishShopContext";
import { toast } from "react-toastify";

const Orders = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();
  const token = localStorage.getItem("token");
  const { backendUrl } = useContext(AvishShopContext);

  const fetchOrders = async () => {
    const res = await axios.post(
      `${backendUrl}/api/avish-orders/userorders-avish`,
      {},
      { headers: { Authorization: `Bearer ${token}` } }
    );
    setOrders(res.data.orders);
    setLoading(false);
  };

  useEffect(() => {
    fetchOrders();
  }, []);

  const cancelItem = async (orderId, itemId, size) => {
    await axios.post(
      `${backendUrl}/api/avish-orders/cancel-avish`,
      { orderId, itemId, size },
      { headers: { Authorization: `Bearer ${token}` } }
    );
    toast.success("Order item cancelled");
    fetchOrders();
  };

  return (
    <div className="min-h-screen bg-gray-100 p-4">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-2xl font-bold mb-6">My Orders</h1>

        {loading
          ? Array(3).fill(0).map((_, i) => <SkeletonOrder key={i} />)
          : orders.map(order => (
              <OrderCard
                key={order._id}
                order={order}
                onCancel={cancelItem}
                navigate={navigate}
              />
            ))}
      </div>
    </div>
  );
};

export default Orders;