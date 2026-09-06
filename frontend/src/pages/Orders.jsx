import React, { useContext, useEffect, useMemo, useState } from "react";
import { ShopContext } from "../context/ShopContext";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import {
  Search,
  Filter,
  ChevronRight,
  Package,
  Truck,
  CheckCircle2,
  XCircle,
} from "lucide-react";

const Orders = () => {
  const { token, backendUrl, currency } = useContext(ShopContext);

  const [orders, setOrders] = useState([]);
  const [customOrders, setCustomOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");

  const [showModal, setShowModal] = useState(false);
  const [selectedItem, setSelectedItem] = useState(null);
  const navigate = useNavigate();
  // const [trackingData, setTrackingData] = useState({});

  const trackingStages = [
    "OrderPlaced",
    "Packing",
    "Shipped",
    "OutForDelivery",
    "Delivered",
  ];

  const statusLabel = {
    OrderPlaced: "Order Placed",
    Packing: "Packing",
    Shipped: "On The Way",
    OutForDelivery: "Out For Delivery",
    Delivered: "Delivered Early",
    Cancelled: "Cancelled",
  };

  const statusColor = {
    OrderPlaced: "text-yellow-600",
    Packing: "text-orange-500",
    Shipped: "text-green-600",
    OutForDelivery: "text-green-600",
    Delivered: "text-green-600",
    Cancelled: "text-red-600",
  };

  const dotColor = {
    OrderPlaced: "bg-yellow-500",
    Packing: "bg-orange-500",
    Shipped: "bg-green-500",
    OutForDelivery: "bg-green-500",
    Delivered: "bg-green-500",
    Cancelled: "bg-red-500",
  };

  const loadOrderData = async () => {
    try {
      setLoading(true);
      if (!token) {
        setLoading(false);
        return;
      }

      const [resResult, customResult] = await Promise.allSettled([
        axios.post(
        backendUrl + "/api/order/userorders",
        {},
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
        ),
        axios.get(backendUrl + "/api/custom-orders/my-orders", {
          headers: { Authorization: `Bearer ${token}` },
        }),
      ]);

      if (resResult.status === "fulfilled" && resResult.value.data.success) {
        setOrders(resResult.value.data.orders.reverse());
      }
      if (customResult.status === "fulfilled" && customResult.value.data.success) {
        setCustomOrders(customResult.value.data.orders);
      }
    } catch (err) {
      console.log(err);
      toast.error("Failed to load orders");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadOrderData();
  }, [token]);

  const allOrders = useMemo(() => [
    ...orders,
    ...customOrders.map((order) => ({
      ...order,
      date: new Date(order.createdAt).getTime(),
      isCustomOrder: true,
      items: [{
        _id: `${order._id}-custom`,
        name: `${order.productName} (Custom)` ,
        image: order.designImages || [],
        price: order.amount,
        quantity: 1,
        size: order.size,
        status: {
          PROCESSING: "Packing",
          SHIPPED: "Shipped",
          DELIVERED: "Delivered",
          CANCELLED: "Cancelled",
        }[order.orderStatus] || "OrderPlaced",
      }],
      shipyaari: {
        ...(order.shipyaari || {}),
        trackingStatus: order.shipyaari?.trackingStatus || order.orderStatus,
      },
    })),
  ], [orders, customOrders]);

//   useEffect(() => {
//   const fetchTracking = async () => {
//     const data = {};

//     for (const order of orders) {
//       if (!order.shipyaari?.awb) continue;

//       try {
//         const res = await fetch(
//           `${backendUrl}/api/shipyaari/tracking?trackingNo=${order.shipyaari.awb}`
//         );

//         const json = await res.json();

//         if (json.success && json.data?.length) {
//           data[order._id] = json.data[0].trackingInfo[0];
//         }
//       } catch (err) {
//         console.log(err);
//       }
//     }

//     setTrackingData(data);
//   };

//   if (orders.length) {
//     fetchTracking();
//   }
// }, [orders, backendUrl]);

  const openCancelModal = (orderId, item) => {
    setSelectedItem({
      orderId,
      itemId: item._id,
      size: item.size,
    });

    setShowModal(true);
  };

  const confirmCancel = async () => {
    try {
      const res = await axios.post(
        backendUrl + "/api/order/cancel",
        selectedItem,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      if (res.data.success) {
        toast.success("Item cancelled");
        loadOrderData();
      } else {
        toast.error(res.data.message);
      }
    } catch {
      toast.error("Cancel Failed");
    } finally {
      setShowModal(false);
      setSelectedItem(null);
    }
  };

  const filteredOrders = useMemo(() => {
    return allOrders
      .map((order) => ({
        ...order,
        items: order.items.filter((item) => {
          const matchesSearch =
            item.name.toLowerCase().includes(search.toLowerCase()) ||
            order._id.toLowerCase().includes(search.toLowerCase());

          const matchesFilter =
            filter === "All" || item.status === filter;

          return matchesSearch && matchesFilter;
        }),
      }))
      .filter((o) => o.items.length > 0);
  }, [allOrders, search, filter]);

  const activeOrderCount = allOrders.filter((order) => order.orderStatus !== "DELIVERED" && order.orderStatus !== "CANCELLED").length;
  const deliveredOrderCount = allOrders.filter((order) => order.orderStatus === "DELIVERED").length;

  const renderSkeletons = () => (
    <div className="mt-8 flex flex-col gap-5" aria-label="Loading orders">
      {[1, 2].map((item) => (
        <div key={item} className="animate-pulse rounded-2xl border border-gray-200 bg-white p-5">
          <div className="flex gap-4">
            <div className="h-24 w-24 shrink-0 rounded-xl bg-gray-200" />
            <div className="flex-1 space-y-3">
              <div className="h-5 w-2/3 rounded bg-gray-200" />
              <div className="h-3 w-1/3 rounded bg-gray-200" />
              <div className="h-3 w-1/2 rounded bg-gray-200" />
            </div>
          </div>
          <div className="mt-7 h-2 w-full rounded bg-gray-200" />
          <div className="mt-6 h-10 w-32 rounded-lg bg-gray-200" />
        </div>
      ))}
    </div>
  );

  return (
    <div className="min-h-screen mt-20 bg-[#fafafa] border-t">

      <div className="max-w-5xl mx-auto px-4 py-8">

        {/* Heading */}

        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gray-500">Account</p>
            <h1 className="mt-2 text-3xl font-black tracking-tight">My orders</h1>
            <p className="mt-2 text-sm text-gray-500">Track every purchase from checkout to delivery.</p>
          </div>
          <div className="grid grid-cols-2 gap-2 text-center text-xs sm:min-w-[220px]">
            <div className="rounded-xl border bg-white px-4 py-3"><strong className="block text-lg text-gray-900">{activeOrderCount}</strong><span className="text-gray-500">In progress</span></div>
            <div className="rounded-xl border bg-white px-4 py-3"><strong className="block text-lg text-gray-900">{deliveredOrderCount}</strong><span className="text-gray-500">Delivered</span></div>
          </div>
        </div>

        {/* Search */}

        <div className="mt-8 flex flex-col md:flex-row gap-4">

          <div className="flex-1 relative">

            <Search
              size={20}
              className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
            />

            <input
              type="text"
              placeholder="Search orders"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full border rounded-xl h-12 pl-12 pr-4 outline-none focus:ring-2 focus:ring-black"
            />

          </div>

          <select
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
            className="border rounded-xl h-12 px-4 bg-white"
          >
            <option>All</option>
            <option>OrderPlaced</option>
            <option>Packing</option>
            <option>Shipped</option>
            <option>OutForDelivery</option>
            <option>Delivered</option>
            <option>Cancelled</option>
          </select>

        </div>
        {/* Orders List */}

      {loading ? renderSkeletons() : filteredOrders.length === 0 ? (
  <div className="flex flex-col items-center justify-center py-24">

    <Package size={70} className="text-gray-300" />

    <h2 className="mt-5 text-2xl font-semibold">
      No Orders Found
    </h2>

    <p className="text-gray-500 mt-2">
      Looks like you haven't placed any orders yet.
    </p>

    <button
      onClick={() => window.location.href = "/collection"}
      className="mt-8 bg-black text-white px-8 py-3 rounded-xl hover:bg-gray-800"
    >
      Continue Shopping
    </button>

  </div>
) : (

<div className="mt-8 flex flex-col gap-5">

{filteredOrders.map((order) => (

<div
key={order._id}
className="bg-white rounded-2xl border border-gray-200 shadow-sm overflow-hidden"
>

{order.items.map((item) => {

const shipyaariStatus =
  order.shipyaari?.trackingStatus?.trim().toUpperCase() || "BOOKED";

const statusMap = {
  BOOKED: "OrderPlaced",
  PICKED: "Packing",
  "PICKED UP": "Packing",
  SHIPPED: "Shipped",
  "IN TRANSIT": "Shipped",
  "OUT FOR DELIVERY": "OutForDelivery",
  DELIVERED: "Delivered",
  CANCELLED: "Cancelled",
  "CANCEL REQUESTED": "Cancelled",
};

const currentStatus =
  statusMap[shipyaariStatus] || item.status;

const currentIndex =
  trackingStages.indexOf(currentStatus);

return (

<div
key={item._id + item.size}
className="p-5 border-b last:border-b-0"
>

{/* Top */}

<div className="flex justify-between items-start gap-4">

<div className="flex gap-4 flex-1">

<img
src={item.image?.[0] || "/placeholder.png"}
alt={item.name}
className="w-24 h-24 rounded-xl object-cover border"
/>

<div className="flex-1">

<h3 className="font-semibold text-lg line-clamp-2">
{item.name}
</h3>

<p className="text-sm text-gray-500 mt-1">
Order #{order._id.slice(-8)}
</p>

<p className="text-sm text-gray-500">
Placed on {new Date(order.date).toLocaleDateString()}
</p>

<div className="flex flex-wrap gap-3 mt-3 text-sm">

<span>
Size :
<b className="ml-1">{item.size}</b>
</span>

<span>
Qty :
<b className="ml-1">{item.quantity}</b>
</span>

<span>
{currency}
<b className="ml-1">
{item.price * item.quantity}
</b>
</span>

</div>

</div>

</div>

<div className="flex flex-col items-end">

<div
className={`flex items-center gap-2 font-medium ${statusColor[currentStatus]}`}
>

<span
className={`w-2.5 h-2.5 rounded-full ${dotColor[currentStatus]}`}
></span>

{statusLabel[currentStatus]}

</div>

<button
  onClick={() =>
    navigate(`/orders/${order._id}/${item._id}`, {
      state: {
        order,
        item,
      },
    })
  }
  className="mt-5 p-2 rounded-full hover:bg-gray-100 transition"
>
  <ChevronRight size={22} />
</button>

</div>

</div>

{/* Mobile */}

<div className="md:hidden mt-4">

<div
className={`inline-flex items-center gap-2 text-sm font-medium ${statusColor[currentStatus]}`}
>

<span
className={`w-2 h-2 rounded-full ${dotColor[currentStatus]}`}
></span>

{statusLabel[currentStatus]}

</div>

</div>

{/* Tracking starts in Part 2B */}
{/* Tracking */}

{currentStatus === "Cancelled" && (
  <div className="flex items-center justify-between mb-4">

    <div>
      <p className="text-sm font-semibold text-red-600">
        Order Cancelled
      </p>

      <p className="text-xs text-gray-500 mt-1">
        Your order has been cancelled.
      </p>
    </div>

    <div className="w-10 h-10 rounded-full bg-red-100 flex items-center justify-center">
      <XCircle size={18} className="text-red-500" />
    </div>

  </div>
)}

<div className="mt-6">

  <div className="flex items-center">

    {trackingStages.map((stage, i) => {

      const completed =
  currentStatus !== "Cancelled" &&
  i <= currentIndex;

      return (

        <React.Fragment key={stage}>

          <div className="flex flex-col items-center">

            <div
              className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${
  currentStatus === "Cancelled"
    ? i === 0
      ? "border-red-500 bg-red-500"
      : "border-gray-300 bg-white"
    : completed
    ? "border-green-500 bg-green-500"
    : "border-gray-300 bg-white"
}`}
            >
             {currentStatus === "Cancelled" ? (
  i === 0 && (
    <XCircle
      size={12}
      className="text-white"
    />
  )
) : completed ? (
  i === currentIndex ? (
    <Truck
      size={12}
      className="text-white tracking-truck"
    />
  ) : (
    <CheckCircle2
      size={12}
      className="text-white"
    />
  )
) : null}
            </div>

          </div>

          {i !== trackingStages.length - 1 && (

            <div
              className={`flex-1 h-[3px] ${
                completed
                  ? "bg-green-500"
                  : "bg-gray-300"
              }`}
            />

          )}

        </React.Fragment>

      );

    })}

  </div>

  <div className="flex justify-between mt-3 text-[11px] text-gray-500">

    <span>Order</span>

    <span>Pack</span>

    <span>Ship</span>

    <span>Out</span>

    <span>Done</span>

  </div>

</div>

{/* Bottom */}

<div className="mt-6 flex flex-col sm:flex-row justify-between items-center gap-4">

  <div>

    <p className="text-sm text-gray-500">

      Payment :
      <span className="font-medium text-black ml-1">
        {order.paymentMethod}
      </span>

    </p>

  </div>

  <div className="flex gap-3">

    {!order.isCustomOrder && currentStatus !== "Delivered" &&
      currentStatus !== "Cancelled" && (

      <button
        onClick={() =>
          openCancelModal(order._id, item)
        }
        className="border border-red-500 text-red-500 px-5 py-2 rounded-lg hover:bg-red-50"
      >
        Cancel Item
      </button>

    )}

    <button
  onClick={() =>
    navigate(`/orders/${order._id}/${item._id}`, {
      state: {
        order,
        item,
      },
    })
  }
  className="bg-black text-white px-5 py-2 rounded-lg hover:bg-gray-800 transition"
>
  Track Order
</button>

  </div>

</div>

</div>

);

})}

</div>

))}

{showModal && (
  <div className="fixed inset-0 z-50 bg-black/40 flex items-center justify-center p-4">

    <div className="bg-white rounded-2xl w-full max-w-md p-6">

      <div className="flex justify-center">

        <div className="w-16 h-16 rounded-full bg-red-100 flex items-center justify-center">

          <XCircle
            size={34}
            className="text-red-500"
          />

        </div>

      </div>

      <h2 className="text-xl font-semibold text-center mt-5">
        Cancel this order?
      </h2>

      <p className="text-center text-gray-500 mt-2">

        Are you sure you want to cancel this item?

      </p>

      <div className="flex gap-3 mt-8">

        <button
          onClick={() => setShowModal(false)}
          className="flex-1 border rounded-xl py-3 hover:bg-gray-100"
        >
          No
        </button>

        <button
          onClick={confirmCancel}
          className="flex-1 bg-red-600 text-white rounded-xl py-3 hover:bg-red-700"
        >
          Yes Cancel
        </button>

      </div>

    </div>

  </div>
)}

</div>

)}
      </div>
    </div>
  );
};

export default Orders;