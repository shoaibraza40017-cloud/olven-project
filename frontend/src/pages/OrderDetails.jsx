import React, { useEffect, useMemo, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import {
  ArrowLeft,
  HelpCircle,
  ChevronRight,
  MapPin,
  Package,
  CreditCard,
  Shield,
  Truck,
  CheckCircle2,
  XCircle,
  CalendarDays,
  Phone,
  User,
  Home,
  ShoppingBag,
  BadgeCheck,
  Clock3,
  Receipt,
  Image as ImageIcon,
} from "lucide-react";
const API_URL = import.meta.env.VITE_BACKEND_URL;

const OrderDetails = () => {
  const navigate = useNavigate();
  const { state } = useLocation();

  if (!state) {
    navigate("/orders");
    return null;
  }

  const { order, item } = state;

  if (order.isCustomOrder) {
    return <CustomOrderDetails order={order} />;
  }
  // const [tracking, setTracking] = useState(null);
  // const [loadingTracking, setLoadingTracking] = useState(true);
  /* ---------------- IMAGE ---------------- */

  const [activeImage, setActiveImage] = useState(
    item.image?.[0] || ""
  );

  /* ---------------- ADDRESS ---------------- */

  const address = order.address || {};

// useEffect(() => {
//   if (!order?.shipyaari?.awb) {
//     setLoadingTracking(false);
//     return;
//   }

//   const fetchTracking = async () => {
//     try {
//       setLoadingTracking(true);

//       const res = await fetch(
//         `${API_URL}/api/shipyaari/tracking?trackingNo=${order.shipyaari.awb}`
//       );

//       const json = await res.json();

//       if (json.success && json.data?.length) {
//         const trackingInfo = json.data[0]?.trackingInfo?.[0] || null;

//         setTracking(trackingInfo);

//         console.log("Tracking:", trackingInfo);
//         console.log("Current Status:", trackingInfo?.currentStatus);
//       } else {
//         setTracking(null);
//       }
//     } catch (err) {
//       console.error("Tracking Error:", err);
//       setTracking(null);
//     } finally {
//       setLoadingTracking(false);
//     }
//   };

//   fetchTracking();
// }, [order?.shipyaari?.awb, API_URL]);

  /* ---------------- TRACKING ---------------- */

  const trackingStages = [
    "OrderPlaced",
    "Packing",
    "Shipped",
    "OutForDelivery",
    "Delivered",
  ];

  const stageLabels = {
    OrderPlaced: "Order Placed",
    Packing: "Packing",
    Shipped: "Shipped",
    OutForDelivery: "Out For Delivery",
    Delivered: "Delivered",
    Cancelled: "Cancelled",
  };

const shipyaariStatus =
  order.shipyaari?.trackingStatus || "BOOKED";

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

function CustomOrderDetails({ order }) {
  const navigate = useNavigate();
  const [activeImage, setActiveImage] = useState(0);
  const images = order.designImages || [];
  const statusMap = {
    PROCESSING: "Packing",
    SHIPPED: "Shipped",
    DELIVERED: "Delivered",
    CANCELLED: "Cancelled",
  };
  const currentStatus = statusMap[order.orderStatus] || "OrderPlaced";
  const stages = ["OrderPlaced", "Packing", "Shipped", "OutForDelivery", "Delivered"];
  const currentIndex = stages.indexOf(currentStatus);
  const address = order.address || {};

  return (
    <main className="min-h-screen bg-[#f6f6f6] px-4 pb-12 pt-24 sm:px-8">
      <div className="mx-auto max-w-4xl">
        <button onClick={() => navigate(-1)} className="mb-5 rounded-lg border bg-white px-4 py-2 text-sm">Back to orders</button>
        <div className="overflow-hidden rounded-2xl border bg-white shadow-sm">
          <div className="flex flex-col justify-between gap-3 border-b p-5 sm:flex-row sm:items-center sm:p-7">
            <div><p className="text-xs font-semibold uppercase tracking-widest text-gray-500">Customized order</p><h1 className="mt-2 text-2xl font-bold">{order.productName}</h1><p className="mt-1 text-sm text-gray-500">Order #{order._id.slice(-8)}</p></div>
            <span className="rounded-full bg-orange-100 px-4 py-2 text-sm font-semibold text-orange-700">{order.orderStatus}</span>
          </div>
          <div className="grid gap-6 p-5 sm:p-7 lg:grid-cols-[1fr_1fr]">
            <section>
              <div className="flex aspect-square items-center justify-center overflow-hidden rounded-xl bg-gray-100">
                {images.length ? <img src={images[activeImage]} alt="Custom design" className="h-full w-full object-contain" /> : <p className="text-sm text-gray-500">No design image uploaded</p>}
              </div>
              <div className="mt-3 flex gap-2 overflow-x-auto">{images.map((image, index) => <button key={image} onClick={() => setActiveImage(index)} className={`shrink-0 rounded-lg border-2 ${index === activeImage ? "border-black" : "border-transparent"}`}><img src={image} alt="Design thumbnail" className="h-16 w-16 rounded-md object-cover" /></button>)}</div>
            </section>
            <section className="space-y-4 text-sm">
              <div className="grid grid-cols-2 gap-3"><p><b>Color</b><br />{order.color}</p><p><b>Size</b><br />{order.size}</p><p><b>Placement</b><br />{order.placement}</p><p><b>Payment</b><br />{order.paymentMethod}</p></div>
              <div className="rounded-xl bg-gray-50 p-4"><b>Custom text</b><p className="mt-1 text-gray-600">{order.designText || "None"}</p></div>
              <div className="rounded-xl bg-gray-50 p-4"><b>Delivery address</b><p className="mt-1 text-gray-600">{address.address}, {address.city}, {address.state} - {address.pincode}</p><p className="text-gray-600">Phone: {address.phone}</p></div>
              <div className="flex justify-between border-t pt-4 text-lg"><b>Total</b><b>₹{order.amount}</b></div>
            </section>
          </div>
          <div className="border-t p-5 sm:p-7"><h2 className="mb-5 text-lg font-bold">Delivery tracking</h2><div className="flex items-center">{stages.map((stage, index) => <React.Fragment key={stage}><div className={`h-4 w-4 shrink-0 rounded-full ${index <= currentIndex ? "bg-green-500" : "border-2 border-gray-300 bg-white"}`} />{index < stages.length - 1 && <div className={`h-1 flex-1 ${index < currentIndex ? "bg-green-500" : "bg-gray-200"}`} />}</React.Fragment>)}</div><div className="mt-3 flex justify-between text-[11px] text-gray-500"><span>Order</span><span>Pack</span><span>Ship</span><span>Out</span><span>Done</span></div>{order.shipyaari?.awb && <p className="mt-5 text-sm text-gray-600">Shipyaari AWB: <b>{order.shipyaari.awb}</b></p>}</div>
        </div>
      </div>
    </main>
  );
}

const currentStatus =
  statusMap[shipyaariStatus] || "OrderPlaced";

const currentStage =
  trackingStages.indexOf(currentStatus);

  /* ---------------- PAYMENT STATUS ---------------- */

const paymentInfo = useMemo(() => {
  // Online Payment
  if (order.paymentMethod !== "COD") {
    return {
      label: "Completed",
      color: "text-green-600",
      bg: "bg-green-100",
    };
  }

  // COD Delivered
  if (currentStatus === "Delivered") {
    return {
      label: "Completed",
      color: "text-green-600",
      bg: "bg-green-100",
    };
  }

  // COD Pending
  return {
    label: "Pending",
    color: "text-orange-600",
    bg: "bg-orange-100",
  };
}, [order.paymentMethod, currentStatus]);

  /* ---------------- DATE ---------------- */

  const orderedDate = new Date(order.date);

  const formattedOrderDate = orderedDate.toLocaleDateString(
    "en-IN",
    {
      day: "2-digit",
      month: "short",
      year: "numeric",
    }
  );

  const estimatedDate = new Date(order.date);

  estimatedDate.setDate(
    estimatedDate.getDate() + 12
  );

  const estimatedDelivery =
    estimatedDate.toLocaleDateString("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });

  const daysLeft = Math.max(
    0,
    Math.ceil(
      (estimatedDate.getTime() - Date.now()) /
        (1000 * 60 * 60 * 24)
    )
  );

  /* ---------------- PRICE ---------------- */

  const subtotal = item.price * item.quantity;

  const total = order.amount;

  const shipping = Math.max(
    0,
    order.amount - subtotal
  );

  const discount = 0;

  /* ---------------- STATUS COLORS ---------------- */

  const statusConfig = {
    OrderPlaced: {
      color: "text-yellow-600",
      bg: "bg-yellow-100",
      border: "border-yellow-300",
      icon: <Clock3 size={22} />,
    },

    Packing: {
      color: "text-blue-600",
      bg: "bg-blue-100",
      border: "border-blue-300",
      icon: <Package size={22} />,
    },

    Shipped: {
      color: "text-purple-600",
      bg: "bg-purple-100",
      border: "border-purple-300",
      icon: <Truck size={22} />,
    },

    OutForDelivery: {
      color: "text-orange-600",
      bg: "bg-orange-100",
      border: "border-orange-300",
      icon: <ShoppingBag size={22} />,
    },

    Delivered: {
      color: "text-green-600",
      bg: "bg-green-100",
      border: "border-green-300",
      icon: <BadgeCheck size={22} />,
    },

    Cancelled: {
      color: "text-red-600",
      bg: "bg-red-100",
      border: "border-red-300",
      icon: <XCircle size={22} />,
    },
  };

  const status = statusConfig[currentStatus];

  const paymentStatus = order.payment
    ? {
        label: "Paid",
        color: "text-green-600",
        bg: "bg-green-100",
      }
    : {
        label:
          order.paymentMethod === "COD"
            ? "Cash On Delivery"
            : "Pending",
        color: "text-orange-600",
        bg: "bg-orange-100",
      };

  return (
    <div className="min-h-screen bg-[#f6f6f6] mt-20">
              {/* ================= HEADER ================= */}

      <div className="sticky top-0 z-40 bg-white border-b">

        <div className="max-w-3xl mx-auto h-16 px-4 flex items-center justify-between">

          <div className="flex items-center gap-3">

            <button
              onClick={() => navigate(-1)}
              className="w-10 h-10 rounded-full hover:bg-gray-100 flex items-center justify-center transition"
            >
              <ArrowLeft size={21} />
            </button>

            <div>

              <h2 className="font-bold tracking-wide">
                ORDER DETAILS
              </h2>

              <p className="text-xs text-gray-500">
                Order #{order._id.slice(-8)}
              </p>

            </div>

          </div>

          <button
            className="flex items-center gap-2 text-sm font-medium hover:text-black text-gray-600"
          >
            <HelpCircle size={18} />
            Help
          </button>

        </div>

      </div>



      <div className="max-w-3xl mx-auto px-4 py-5 space-y-5">




        {/* ================= PRODUCT SUMMARY ================= */}

        <div className="bg-white rounded-3xl border shadow-sm overflow-hidden">

          {/* Estimated Delivery */}

          {item.status !== "Delivered" &&
            item.status !== "Cancelled" && (

            <div className="bg-green-50 border-b px-5 py-4">

              <div className="flex items-center gap-3">

                <div className="w-12 h-12 rounded-full bg-green-100 flex items-center justify-center">

                  <Truck
                    className="text-green-600"
                    size={22}
                  />

                </div>

                <div>

                  <p className="text-xs uppercase text-green-700 font-semibold tracking-wide">

                    Estimated Delivery

                  </p>

                  <h3 className="text-xl font-bold mt-1">

                    {estimatedDelivery}

                  </h3>

                  <p className="text-sm text-gray-600 mt-1">

                    {daysLeft === 0
                      ? "Arriving Today"
                      : `${daysLeft} day${
                          daysLeft > 1 ? "s" : ""
                        } remaining`}

                  </p>

                </div>

              </div>

            </div>

          )}






          {/* Product */}

          <div className="p-5">

            <div className="flex gap-4">

              {/* Main Image */}

              <div className="w-28">

                <img
                  src={activeImage}
                  alt={item.name}
                  className="w-28 h-28 rounded-2xl object-cover border"
                />



                {/* Thumbnails */}

                {/* {item.image?.length > 1 && (

                  <div className="grid grid-cols-4 gap-2 mt-3">

                    {item.image.map((img, index) => (

                      <button
                        key={index}
                        onClick={() =>
                          setActiveImage(img)
                        }
                        className={`rounded-lg overflow-hidden border-2 transition ${
                          activeImage === img
                            ? "border-black"
                            : "border-gray-200"
                        }`}
                      >

                        <img
                          src={img}
                          alt=""
                          className="w-full h-12 object-cover"
                        />

                      </button>

                    ))}

                  </div>

                )} */}

              </div>





              {/* Right */}

              <div className="flex-1">

                <div className="flex justify-between items-start gap-3">

                  <div>

                    <h2 className="text-lg font-bold leading-6">

                      {item.name}

                    </h2>

                    <p className="text-sm text-gray-500 mt-1">

                      Order #{order._id.slice(-8)}

                    </p>

                  </div>

                  <div className="text-right">

                    <p className="text-2xl font-bold">

                      ₹{item.price}

                    </p>

                    <p className="text-xs text-gray-500">

                      Inclusive of all taxes

                    </p>

                  </div>

                </div>





                <div className="flex flex-wrap gap-5 mt-5 text-sm">

                  <div>

                    <p className="text-gray-500">

                      Size

                    </p>

                    <p className="font-semibold">

                      {item.size}

                    </p>

                  </div>

                  <div>

                    <p className="text-gray-500">

                      Quantity

                    </p>

                    <p className="font-semibold">

                      {item.quantity}

                    </p>

                  </div>

                  <div>

                    <p className="text-gray-500">

                      Payment

                    </p>

                    <p className="font-semibold">

                      {order.paymentMethod}

                    </p>

                  </div>

                </div>





                {/* <div className="mt-5 flex items-center gap-4 flex-wrap">

                  <div className="flex items-center gap-2">

                    <CalendarDays
                      size={18}
                      className="text-gray-400"
                    />

                    <span className="text-sm text-gray-500">

                      Ordered on

                    </span>

                    <span className="font-semibold text-sm">

                      {formattedOrderDate}

                    </span>

                  </div>



                  <div
                    className={`px-3 py-1 rounded-full text-xs font-semibold flex items-center gap-2 ${status.bg} ${status.color}`}
                  >

                    {status.icon}

                    {stageLabels[item.status]}

                  </div>

                </div> */}

              </div>

            </div>

          </div>

        </div>



        {/* ================= TRACKING SECTION START ================= */}
                {/* ================= TRACKING ================= */}

        <div className="bg-white rounded-3xl border shadow-sm overflow-hidden">

          <div className="p-5">

            <div className="flex items-center justify-between">

              <div>

                <h3 className="text-lg font-bold">
                  Track Order
                </h3>

                <p className="text-sm text-gray-500 mt-1">

                  {currentStatus === "Cancelled"
                    ? "Your order has been cancelled."
                    : currentStatus === "Delivered"
                    ? "Package delivered successfully."
                    : "We're preparing your order for delivery."}

                </p>

              </div>

              <div
                className={`w-14 h-14 rounded-full flex items-center justify-center ${status.bg}`}
              >

                {status.icon}

              </div>

            </div>



            {/* Timeline */}

            <div className="mt-10 flex items-center">

              {trackingStages.map((stage, index) => {

                const completed =
                  currentStatus !== "Cancelled" &&
                  index <= currentStage;

                const current =
                  currentStatus !== "Cancelled" &&
                  index === currentStage;

                return (

                  <React.Fragment key={stage}>

                    <div className="flex flex-col items-center relative">

                      <div
                        className={`w-8 h-8 rounded-full border-2 flex items-center justify-center transition-all duration-300

                        ${
                          currentStatus === "Cancelled"
                            ? index === 0
                              ? "bg-red-500 border-red-500"
                              : "bg-white border-gray-300"
                            : completed
                            ? "bg-green-500 border-green-500"
                            : "bg-white border-gray-300"
                        }

                        ${current ? "ring-4 ring-green-100" : ""}

                      `}
                      >

                        {completed &&
   currentStatus !== "Cancelled" &&
  (
    current ? (
      <Truck
        size={16}
        className="text-white tracking-truck"
      />
    ) : (
      <CheckCircle2
        size={16}
        className="text-white"
      />
    )
  )
}

{currentStatus === "Cancelled" &&
  index === 0 && (
    <XCircle
      size={16}
      className="text-white"
    />
)}

                      </div>

                    </div>

                    {index !== trackingStages.length - 1 && (

                      <div
                        className={`flex-1 h-[4px] rounded-full transition-all

                        ${
                          currentStatus === "Cancelled"
                            ? "bg-gray-300"
                            : completed
                            ? "bg-green-500"
                            : "bg-gray-300"
                        }

                      `}
                      />

                    )}

                  </React.Fragment>

                );

              })}

            </div>



            {/* Labels */}

            <div className="flex justify-between mt-5">

              {trackingStages.map((stage) => (

                <div
                  key={stage}
                  className="text-center w-14"
                >

                  <p className="text-[11px] text-gray-500 leading-4">

                    {stage === "OrderPlaced"
                      ? "Order"
                      : stage === "OutForDelivery"
                      ? "Out"
                      : stageLabels[stage]}

                  </p>

                </div>

              ))}

            </div>

          </div>



          {/* Bottom Status Cards */}

          <div className="grid grid-cols-2 gap-4 border-t p-5">

            <div className="rounded-2xl border p-4">

              <div className="flex items-center gap-3">

                <CalendarDays
                  size={18}
                  className="text-gray-500"
                />

                <div>

                  <p className="text-xs text-gray-500">

                    Ordered On

                  </p>

                  <p className="font-semibold mt-1">

                    {formattedOrderDate}

                  </p>

                </div>

              </div>

            </div>



            <div className="rounded-2xl border p-4">

              <div className="flex items-center gap-3">

                <Truck
                  size={18}
                  className="text-gray-500"
                />

                <div>

                  <p className="text-xs text-gray-500">

                    Current Status

                  </p>

                  <p className={`font-semibold mt-1 ${status.color}`}>

                    {stageLabels[currentStatus]}

                  </p>

                </div>

              </div>

            </div>



            {currentStatus !== "Cancelled" &&
              currentStatus !== "Delivered" && (

              <>

                <div className="rounded-2xl border p-4">

                  <div className="flex items-center gap-3">

                    <Clock3
                      size={18}
                      className="text-gray-500"
                    />

                    <div>

                      <p className="text-xs text-gray-500">

                        Estimated Delivery

                      </p>

                      <p className="font-semibold mt-1">

                        {estimatedDelivery}

                      </p>

                    </div>

                  </div>

                </div>



                <div className="rounded-2xl border p-4">

                  <div className="flex items-center gap-3">

                    <Package
                      size={18}
                      className="text-gray-500"
                    />

                    <div>

                      <p className="text-xs text-gray-500">

                        Remaining

                      </p>

                      <p className="font-semibold mt-1">

                        {daysLeft === 0
                          ? "Today"
                          : `${daysLeft} Days`}

                      </p>

                    </div>

                  </div>

                </div>

              </>

            )}

          </div>

        </div>



        {/* ================= DELIVERY ADDRESS START ================= */}
                {/* ================= DELIVERY ADDRESS ================= */}

      <div className="bg-white rounded-3xl border shadow-sm overflow-hidden">

  {/* Header */}

  <div className="px-5 py-4 border-b flex items-center justify-between">

    <div className="flex items-center gap-2">
      <MapPin size={20} className="text-gray-600" />

      <h3 className="text-lg font-bold">
        Delivery Address
      </h3>
    </div>

    <span className="text-xs px-3 py-1 rounded-full bg-green-100 text-green-700 font-semibold">
      Home
    </span>

  </div>

  {/* Body */}

  <div className="p-5">

    <div className="grid grid-cols-[48px_1fr] gap-x-4">

      {/* Left Icons */}

      <div className="flex flex-col items-center">

        <div className="w-12 h-12 rounded-full bg-gray-100 flex items-center justify-center">

          <User
            size={22}
            className="text-gray-600"
          />

        </div>

        <Home
          size={18}
          className="text-gray-400 mt-7"
        />

        <Phone
          size={18}
          className="text-gray-400 mt-10"
        />

      </div>

      {/* Right Content */}

      <div>

        <h4 className="font-bold text-lg">
          {address.firstName} {address.lastName}
        </h4>

        {/* Address */}

        <div className="mt-4">

          <p className="text-xs font-semibold text-gray-500 uppercase">
            Address
          </p>

          <p className="text-gray-700 leading-6 mt-1">
            {address.street}, {address.city}, {address.state},{" "}
            {address.country} - {address.zipcode}
          </p>

        </div>

        {/* Phone */}

        <div className="mt-5">

          <p className="text-xs font-semibold text-gray-500 uppercase">
            Phone
          </p>

          <p className="font-semibold text-gray-800 mt-1">
            +91 {address.phone}
          </p>

        </div>

      </div>

    </div>

  </div>

</div>




        {/* ================= ORDERED ITEM ================= */}

        <div className="bg-white rounded-3xl border shadow-sm overflow-hidden">

          <div className="px-5 py-4 border-b flex items-center justify-between">

            <div className="flex items-center gap-2">

              <ShoppingBag
                size={20}
                className="text-gray-600"
              />

              <h3 className="text-lg font-bold">

                Ordered Item

              </h3>

            </div>

            <span className="text-sm text-gray-500">

              Qty : {item.quantity}

            </span>

          </div>





          <div className="p-5">

            <div className="flex gap-5">

              <div className="relative">

                <img
                  src={activeImage}
                  alt={item.name}
                  className="w-32 h-32 rounded-2xl object-cover border"
                />

                <div className="absolute bottom-2 right-2 bg-black/70 text-white text-[11px] px-2 py-1 rounded-full">

                  <ImageIcon size={12} className="inline mr-1" />

                  {item.image.length}

                </div>

              </div>





              <div className="flex-1">

                <h2 className="text-lg font-bold leading-7">

                  {item.name}

                </h2>

                <p className="text-sm text-gray-500 mt-1">

                  Product ID :
                  {" "}
                  {item.productId.slice(-8).toUpperCase()}

                </p>





                <div className="grid grid-cols-2 gap-4 mt-5">

                  <div>

                    <p className="text-xs uppercase text-gray-400">

                      Size

                    </p>

                    <p className="font-semibold mt-1">

                      {item.size}

                    </p>

                  </div>

                  <div>

                    <p className="text-xs uppercase text-gray-400">

                      Quantity

                    </p>

                    <p className="font-semibold mt-1">

                      {item.quantity}

                    </p>

                  </div>

                  <div>

                    <p className="text-xs uppercase text-gray-400">

                      Unit Price

                    </p>

                    <p className="font-semibold mt-1">

                      ₹{item.price}

                    </p>

                  </div>

                  <div>

                    <p className="text-xs uppercase text-gray-400">

                      Total

                    </p>

                    <p className="font-bold text-lg mt-1">

                      ₹{subtotal}

                    </p>

                  </div>

                </div>
              </div>

            </div>





            {/* Product Gallery */}

            {item.image.length > 1 && (

              <div className="mt-6 border-t pt-5">

                <h4 className="font-semibold mb-4">

                  Product Gallery

                </h4>

                <div className="flex gap-3 overflow-x-auto scrollbar-hide">

                  {item.image.map((img, index) => (

                    <button
                      key={index}
                      onClick={() => setActiveImage(img)}
                      className={`rounded-xl overflow-hidden border-2 transition-all flex-shrink-0 ${
                        activeImage === img
                          ? "border-black scale-105"
                          : "border-gray-200"
                      }`}
                    >

                      <img
                        src={img}
                        alt=""
                        className="w-20 h-20 object-cover"
                      />

                    </button>

                  ))}

                </div>

              </div>

            )}

          </div>

        </div>



        {/* ================= PRICE DETAILS START ================= */}
        {/* ================= PRICE DETAILS ================= */}

        <div className="grid md:grid-cols-2 gap-5">

          {/* Price Details */}

          <div className="bg-white rounded-3xl border shadow-sm overflow-hidden">

            <div className="px-5 py-4 border-b">

              <h3 className="text-lg font-bold">
                Price Details
              </h3>

            </div>

            <div className="p-5 space-y-4">

              <div className="flex justify-between">

                <span className="text-gray-600">
                  Price ({item.quantity} Item)
                </span>

                <span className="font-medium">
                  ₹{subtotal}
                </span>

              </div>

              <div className="flex justify-between">

                <span className="text-gray-600">
                  Shipping Charges
                </span>

                {shipping === 0 ? (
                  <span className="font-semibold text-green-600">
                    FREE
                  </span>
                ) : (
                  <span className="font-medium">
                    ₹{shipping}
                  </span>
                )}

              </div>

              <div className="flex justify-between">

                <span className="text-gray-600">
                  Discount
                </span>

                <span className="font-medium text-green-600">
                  - ₹{discount}
                </span>

              </div>

              <div className="border-t pt-4 flex justify-between text-lg">

                <span className="font-bold">
                  Total Amount
                </span>

                <span className="font-bold">
                  ₹{total}
                </span>

              </div>

            </div>

          </div>



          {/* Payment Information */}

          <div className="bg-white rounded-3xl border shadow-sm overflow-hidden">

            <div className="px-5 py-4 border-b">

              <h3 className="text-lg font-bold">
                Payment Information
              </h3>

            </div>

            <div className="p-5">

              <div className="flex items-center justify-between py-3 border-b">

                <span className="text-gray-600">
                  Payment Method
                </span>

                <span className="font-semibold">
                  {order.paymentMethod}
                </span>

              </div>

              <div className="flex items-center justify-between py-3 border-b">

                <span className="text-gray-600">
                  Payment Status
                </span>

                <span
                  className={`px-3 py-1 rounded-full text-xs font-semibold ${paymentInfo.bg} ${paymentInfo.color}`}
                >
                  {paymentInfo.label}
                </span>

              </div>

              <div className="flex items-center justify-between py-3 border-b">

                <span className="text-gray-600">
                  Order ID
                </span>

                <span className="font-medium text-right text-sm break-all">
                  {order._id}
                </span>

              </div>

            
            </div>

          </div>

        </div>



        {/* ================= ORDER SUMMARY ================= */}

       <div className="bg-white rounded-3xl border shadow-sm overflow-hidden">

  {/* Header */}

  <div className="px-5 py-4 border-b">
    <h3 className="text-lg font-bold">
      Order Summary
    </h3>
  </div>

  {/* Body */}

  <div className="p-5">

    <div className="grid grid-cols-2 gap-x-6 gap-y-5">

      {/* Order Date */}

      <div>
        <p className="text-xs uppercase text-gray-500 font-medium">
          Order Date
        </p>

        <p className="font-semibold text-gray-900 mt-1">
          {formattedOrderDate}
        </p>
      </div>

      {/* Estimated Delivery */}

      <div>
        <p className="text-xs uppercase text-gray-500 font-medium">
          Estimated Delivery
        </p>

        <p className="font-semibold text-gray-900 mt-1">
          {currentStatus === "Delivered"
            ? "Delivered"
            : currentStatus === "Cancelled"
            ? "--"
            : estimatedDelivery}
        </p>
      </div>

      {/* Order Status */}

      <div>
        <p className="text-xs uppercase text-gray-500 font-medium">
          Order Status
        </p>

        <p className={`font-semibold mt-1 ${status.color}`}>
          {stageLabels[currentStatus]}
        </p>
      </div>

      {/* Payment */}

      <div>
        <p className="text-xs uppercase text-gray-500 font-medium">
          Payment
        </p>

        <p className="font-semibold text-gray-900 mt-1">
          {paymentInfo.label}
        </p>
      </div>

    </div>

  </div>

</div>


        {/* ================= ORDER MESSAGE ================= */}

        {currentStatus === "Delivered" && (

          <div className="bg-green-50 border border-green-200 rounded-3xl p-6">

            <div className="flex items-start gap-4">

              <div className="w-14 h-14 rounded-full bg-green-100 flex items-center justify-center">

                <CheckCircle2
                  size={28}
                  className="text-green-600"
                />

              </div>

              <div>

                <h3 className="text-xl font-bold text-green-700">

                  Delivered Successfully 🎉

                </h3>

                <p className="text-sm text-green-700 mt-2">

                  Your order has been delivered successfully.
                  Thank you for shopping with us.

                </p>

              </div>

            </div>

          </div>

        )}



        {currentStatus === "Cancelled" && (

          <div className="bg-red-50 border border-red-200 rounded-3xl p-6">

            <div className="flex items-start gap-4">

              <div className="w-14 h-14 rounded-full bg-red-100 flex items-center justify-center">

                <XCircle
                  size={28}
                  className="text-red-600"
                />

              </div>

              <div>

                <h3 className="text-xl font-bold text-red-700">

                  Order Cancelled

                </h3>

                <p className="text-sm text-red-700 mt-2">

                  This order has been cancelled.
                  If any payment was made online,
                  the refund will be processed according
                  to the payment provider's policy.

                </p>

              </div>

            </div>

          </div>

        )}

      </div>

    </div>

  );

};

export default OrderDetails;