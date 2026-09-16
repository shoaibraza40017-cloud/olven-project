import React, {
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";

import {
  useLocation,
  useNavigate,
} from "react-router-dom";

import {
  Truck,
  CreditCard,
  ShoppingBag,
} from "lucide-react";
import axios from "axios";

import { toast } from "react-toastify";

import { ShopContext} from "../context/ShopContext";
import { UserContext } from "../context/UserContext";

import AddAddressModal from "../components/profile/AddAddressModal";
import EditAddressModal from "../components/profile/EditAddressModal";
import CouponInput from "../components/CouponInput";

import { getProfile } from "../services/userService";

const BuyNow = () => {
  const navigate = useNavigate();

  const location = useLocation();

  const { state } = location;

  const item = state?.item;
  const cartItems = state?.items || [];
  const isCartCheckout = state?.checkoutType === "cart";

  const token = localStorage.getItem("token");

  const {
  currency,
  delivery_fee,
  backendUrl,
  clearCart,
  appliedCoupon,
} = useContext(ShopContext);

  const {
    user,
  } = useContext(UserContext);

 

  const [loading, setLoading] = useState(false);

  const [paymentMethod, setPaymentMethod] =
    useState("COD");

  const [addresses, setAddresses] =
    useState([]);

  const [selectedAddress, setSelectedAddress] =
    useState(null);

  const [showAddModal, setShowAddModal] =
    useState(false);

  const [editAddress, setEditAddress] =
    useState(null);

    const FREE_DELIVERY_LIMIT = 1499;

  // -----------------------------
  // PRICE
  // -----------------------------

const subtotal = useMemo(() => {
  if (isCartCheckout) {
    return cartItems.reduce(
      (total, product) =>
        total + product.price * product.quantity,
      0
    );
  }

  return Number(item?.price || 0);
}, [item, cartItems, isCartCheckout]);

  const deliveryCharge = useMemo(() => {
  if (subtotal === 0) return 0;

  return subtotal >= FREE_DELIVERY_LIMIT
    ? 0
    : delivery_fee;
}, [subtotal, delivery_fee]);

  const isCodAvailable = subtotal >= FREE_DELIVERY_LIMIT;

  useEffect(() => {
    if (!isCodAvailable && paymentMethod === "COD") {
      setPaymentMethod("RAZORPAY");
    }
  }, [isCodAvailable, paymentMethod]);

  const totalAmount = useMemo(() => {
    const discount = appliedCoupon
      ? Math.round((appliedCoupon.discount / 100) * subtotal)
      : 0;
    return subtotal + deliveryCharge - discount;
  }, [subtotal, deliveryCharge, appliedCoupon]);

  // -----------------------------
  // PAGE LOAD
  // -----------------------------

  useEffect(() => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  }, []);

  // -----------------------------
  // LOGIN CHECK
  // -----------------------------

useEffect(() => {
  if (!token) {
    toast.error("Please login first.");
    navigate("/login");
    return;
  }

  if (!isCartCheckout && !item) {
    toast.error("Invalid Buy Now request.");
    navigate("/collection");
    return;
  }

  if (isCartCheckout && cartItems.length === 0) {
    toast.error("Your cart is empty.");
    navigate("/cart");
    return;
  }
}, [token, item, cartItems, isCartCheckout, navigate]);

  // -----------------------------
  // ADDRESS LOADING
  // Part 2
  // -----------------------------

useEffect(() => {
  loadAddresses();
}, []);

// -----------------------------
// LOAD USER ADDRESSES
// -----------------------------

const loadAddresses = async () => {
  try {
    const data = await getProfile();

    if (data.success) {
      const userAddresses = data.user.addresses || [];

      setAddresses(userAddresses);

      // Default Address
      const defaultAddress = userAddresses.find(
        (address) => address.isDefault
      );

      if (defaultAddress) {
        setSelectedAddress(defaultAddress);
      } else if (userAddresses.length > 0) {
        setSelectedAddress(userAddresses[0]);
      }
    }
  } catch (error) {
    console.log(error);

    toast.error("Unable to load addresses");
  }
};

  // -----------------------------
  // PLACE ORDER
  // Part 6
  // -----------------------------

const handlePlaceOrder = async () => {
  if (!selectedAddress) {
    toast.error("Please select a delivery address.");
    return;
  }

  try {
    setLoading(true);

    const orderItems = isCartCheckout
  ? cartItems.map((product) => ({
      _id: product._id,
      quantity: product.quantity,
      size: product.size,
    }))
  : [
      {
        _id: item._id,
        quantity: item.quantity,
        size: item.size,
      },
    ];

    const orderData = {
  items: orderItems,
  amount: totalAmount,
  address: selectedAddress,
  orderFrom: isCartCheckout ? "Cart" : "BuyNow",
};

    // ==========================
    // CASH ON DELIVERY
    // ==========================
    if (paymentMethod === "COD") {
      if (!isCodAvailable) {
        toast.error("Cash on Delivery is only available for orders of ₹1,499 and above. Please use Online Payment.");
        setLoading(false);
        return;
      }

      const { data } = await axios.post(
        `${backendUrl}/api/order/place`,
        orderData,
        {
          headers: {
            Authorization: `Bearer ${token}`,
            }
        }
      );

      if (data.success) {
        clearCart();
        toast.success(data.message || "Order placed successfully.");

        navigate("/orders");

        return;
      }

      toast.error(data.message || "Unable to place order.");

      return;
    }

    // ==========================
    // CREATE RAZORPAY ORDER
    // ==========================

    const razorpayResponse = await axios.post(
      `${backendUrl}/api/order/razorpay`,
      {
        amount: totalAmount,
      },
      {
       headers: {
        Authorization: `Bearer ${token}`,
       },
      }
    );

    if (!razorpayResponse.data.success) {
      toast.error(
        razorpayResponse.data.message || "Unable to initiate payment."
      );

      return;
    }

    const razorpayOrder = razorpayResponse.data.order;

    const options = {
      key: import.meta.env.VITE_RAZORPAY_KEY_ID,

      amount: razorpayOrder.amount,

      currency: razorpayOrder.currency,

      name: "DudeDice",

      description: "Order Payment",

      order_id: razorpayOrder.id,
      handler: async function (response) {
  try {
    const verifyResponse = await axios.post(
      `${backendUrl}/api/order/verifyRazorpay`,
      {
        razorpay_order_id: response.razorpay_order_id,
        razorpay_payment_id: response.razorpay_payment_id,
        razorpay_signature: response.razorpay_signature,

        items: orderItems,
        amount: totalAmount,
        address: selectedAddress,
        orderFrom: isCartCheckout ? "Cart" : "BuyNow",
      },
      {
        headers: {
            Authorization: `Bearer ${token}`,
        }
      }
    );

    if (verifyResponse.data.success) {
      toast.success(
        verifyResponse.data.message || "Payment successful."
      );

      navigate("/orders");
    } else {
      toast.error(
        verifyResponse.data.message ||
          "Payment verification failed."
      );
    }
  } catch (error) {
    console.log(error);

    toast.error("Payment verification failed.");
  } finally {
    setLoading(false);
  }
},

prefill: {
  name: `${user?.firstName || ""} ${user?.lastName || ""}`.trim(),
  email: user?.email || "",
  contact:
    selectedAddress?.phone ||
    user?.phone ||
    "",
},

theme: {
  color: "#000000",
},
};

const razorpay = new window.Razorpay(options);

razorpay.on("payment.failed", function (response) {
  toast.error(
    response.error?.description || "Payment failed."
  );

  setLoading(false);
});

razorpay.open();
} catch (error) {
  console.log(error);

  toast.error(
    error?.response?.data?.message ||
      error.message ||
      "Something went wrong."
  );
} finally {
  if (paymentMethod === "COD") {
    setLoading(false);
  }
}
};

  if (!isCartCheckout && !item) return null;

  return (
    <div className="min-h-screen mt-20 bg-[#fafafa] py-10 pb-28 lg:pb-10">

      <div className="max-w-7xl mx-auto px-4">

        {/* Header */}

        <div className="mb-8">

          <h1 className="text-3xl font-bold">

            Checkout

          </h1>

          <p className="text-gray-500 mt-2">

            Complete your purchase securely.

          </p>

        </div>

        {/* Main Layout */}

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

          {/* LEFT */}

          <div className="lg:col-span-2 space-y-6">

            {/* Address */}

            <div className="bg-white rounded-2xl border p-6">

              <div className="flex items-center gap-3 mb-6">

                <Truck size={22} />

                <h2 className="text-xl font-semibold">

                  Delivery Address

                </h2>

              </div>

             {addresses.length === 0 ? (

  <div className="border-2 border-dashed border-gray-300 rounded-2xl py-12 flex flex-col items-center justify-center">

    <Truck size={40} className="text-gray-400 mb-4" />

    <h3 className="text-lg font-semibold">
      No Address Found
    </h3>

    <p className="text-gray-500 text-sm mt-2">
      Please add a delivery address to continue.
    </p>

    <button
      onClick={() => setShowAddModal(true)}
      className="mt-6 px-6 py-3 rounded-xl bg-black text-white hover:bg-gray-900 transition"
    >
      + Add New Address
    </button>

  </div>

) : (

  <div className="space-y-5">

    {addresses.map((address) => {

      const isSelected =
        selectedAddress?._id === address._id;

      return (

        <div
          key={address._id}
          onClick={() => setSelectedAddress(address)}
          className={`rounded-2xl border cursor-pointer transition-all duration-300
          ${
            isSelected
              ? "border-black bg-gray-50 shadow-md"
              : "border-gray-200 hover:border-black"
          }`}
        >

          <div className="p-5">

            <div className="flex justify-between items-start">

              <div className="flex gap-4">

                <input
                  type="radio"
                  checked={isSelected}
                  onChange={() =>
                    setSelectedAddress(address)
                  }
                  className="mt-1 accent-black"
                />

                <div>

                  <div className="flex items-center gap-2">

                    <h3 className="font-semibold text-lg">

                      {address.name}

                    </h3>

                    {address.isDefault && (

                      <span className="text-xs bg-black text-white px-2 py-1 rounded-full">

                        Default

                      </span>

                    )}

                  </div>

                  <p className="mt-3 text-gray-600">

                    {address.address}

                  </p>

                  <p className="text-gray-600">

                    {address.city}, {address.state}

                  </p>

                  <p className="text-gray-600">

                    {address.pincode}

                  </p>

                  <p className="mt-2 font-medium">

                    +91 {address.phone}

                  </p>

                  {isSelected && (

                    <div className="mt-4">

                      <span className="bg-green-100 text-green-700 text-xs font-medium px-3 py-1 rounded-full">

                        Selected Address

                      </span>

                    </div>

                  )}

                </div>

              </div>

              <button
                onClick={(e) => {
                  e.stopPropagation();
                  setEditAddress(address);
                }}
                className="text-sm font-medium hover:underline"
              >
                Edit
              </button>

            </div>

          </div>

        </div>

      );

    })}

    <button
      onClick={() => setShowAddModal(true)}
      className="w-full py-4 rounded-2xl border-2 border-dashed border-gray-300 hover:border-black transition font-medium"
    >
      + Add Another Address
    </button>

  </div>

)}

            </div>

            {/* Payment */}

            <div className="bg-white rounded-2xl border p-6">

              <div className="flex items-center gap-3 mb-6">

                <CreditCard size={22} />

                <h2 className="text-xl font-semibold">

                  Payment Method

                </h2>

              </div>

              <div className="space-y-4">

  {/* Cash On Delivery */}

  <label
    onClick={(e) => {
      if (!isCodAvailable) {
        e.preventDefault();
        toast.info("Cash on Delivery is only available on orders of ₹1,499 and above.");
      }
    }}
    className={`flex items-start justify-between border rounded-2xl p-5 transition-all
      ${
        !isCodAvailable
          ? "border-gray-200 bg-gray-50 opacity-60 cursor-not-allowed"
          : paymentMethod === "COD"
            ? "border-black bg-gray-50 cursor-pointer"
            : "border-gray-200 hover:border-black cursor-pointer"
      }`}
  >
    <div className="flex items-start gap-4">

      <input
        type="radio"
        disabled={!isCodAvailable}
        checked={paymentMethod === "COD" && isCodAvailable}
        onChange={() => isCodAvailable && setPaymentMethod("COD")}
        className="accent-black mt-1"
      />

      <div>

        <h3 className="font-semibold text-gray-800">

          Cash on Delivery

        </h3>

        <p className="text-sm text-gray-500 mt-1">

          {isCodAvailable
            ? "Pay when your order arrives."
            : "Available only on orders of ₹1,499 and above."}

        </p>

        {!isCodAvailable && subtotal > 0 && (
          <p className="text-xs text-amber-700 font-medium mt-2">
            💡 Add items worth <b>₹{FREE_DELIVERY_LIMIT - subtotal}</b> more to enable Cash on Delivery
          </p>
        )}

      </div>

    </div>

    <span className={`text-xs px-3 py-1 rounded-full shrink-0 font-medium ${
      isCodAvailable 
        ? "bg-green-100 text-green-700" 
        : "bg-amber-100 text-amber-700"
    }`}>

      {isCodAvailable ? "Available" : "Min ₹1,499"}

    </span>

  </label>

  {/* Online Payment (Razorpay) */}

  <label
    onClick={() => setPaymentMethod("RAZORPAY")}
    className={`flex items-start justify-between border rounded-2xl p-5 cursor-pointer transition-all
      ${
        paymentMethod === "RAZORPAY"
          ? "border-black bg-gray-50"
          : "border-gray-200 hover:border-black"
      }`}
  >
    <div className="flex items-start gap-4">

      <input
        type="radio"
        checked={paymentMethod === "RAZORPAY"}
        onChange={() => setPaymentMethod("RAZORPAY")}
        className="accent-black mt-1"
      />

      <div>

        <div className="flex items-center gap-2 flex-wrap">
          <h3 className="font-bold text-gray-800">
            Online Payment
          </h3>
          <span className="text-[10px] bg-blue-100 text-blue-700 font-semibold px-2 py-0.5 rounded-full">
            Instant & Secure
          </span>
        </div>

        <p className="text-sm text-gray-500 mt-1">

          UPI (Google Pay, PhonePe, Paytm), Credit / Debit Cards, Net Banking & Wallets

        </p>

      </div>

    </div>

    <span className="text-xs bg-blue-100 text-blue-700 px-3 py-1 rounded-full shrink-0 font-medium">

      Recommended

    </span>

  </label>

  {/* Button */}

  <button
    onClick={handlePlaceOrder}
    disabled={loading || !selectedAddress}
    className={`w-full mt-2 py-4 rounded-2xl text-white font-semibold transition
      ${
        loading || !selectedAddress
          ? "bg-gray-400 cursor-not-allowed"
          : "bg-black hover:bg-gray-900"
      }`}
  >
    {loading ? "Placing Order..." : "Place Order"}
  </button>

</div>

            </div>

          </div>

          {/* RIGHT */}

          <div>

           <div className="sticky top-24">

  <div className="bg-white rounded-2xl border border-gray-200 overflow-hidden shadow-sm">

    {/* Header */}

    <div className="px-6 py-5 border-b border-gray-100">

      <div className="flex items-center gap-3">

        <ShoppingBag size={22} />

        <h2 className="text-xl font-semibold">
          Order Summary
        </h2>

      </div>

    </div>

    <div className="px-6 pt-5">
      <CouponInput />
    </div>

    {/* Product */}

<div className="p-6">

  {isCartCheckout ? (

    <div className="space-y-5">

      {cartItems.map((product) => (

        <div
          key={`${product._id}-${product.size}`}
          className="flex gap-4 border-b pb-4"
        >

          <div className="w-24 h-24 rounded-xl overflow-hidden border bg-gray-100 flex-shrink-0">

            <img
              src={Array.isArray(product.image) ? product.image[0] : product.image}
              alt={product.name}
              className="w-full h-full object-cover"
            />

          </div>

          <div className="flex-1">

            <h3 className="text-lg font-semibold">
              {product.name}
            </h3>

            <div className="flex gap-2 mt-2">

              <span className="px-3 py-1 rounded-full bg-gray-100 text-sm">
                Size : {product.size}
              </span>

              <span className="px-3 py-1 rounded-full bg-gray-100 text-sm">
                Qty : {product.quantity}
              </span>

            </div>

            <p className="mt-3 font-bold">
              {currency}
              {product.price}
            </p>

          </div>

        </div>

      ))}

    </div>

  ) : (

    <div className="flex gap-4">

      <div className="w-24 h-24 rounded-xl overflow-hidden border bg-gray-100 flex-shrink-0">

        <img
          src={Array.isArray(item.image) ? item.image[0] : item.image}
          alt={item.name}
          className="w-full h-full object-cover"
        />

      </div>

      <div className="flex-1">

        <h3 className="text-lg font-semibold">
          {item.name}
        </h3>

        <div className="flex gap-2 mt-2">

          <span className="px-3 py-1 rounded-full bg-gray-100 text-sm">
            Size : {item.size}
          </span>

          <span className="px-3 py-1 rounded-full bg-gray-100 text-sm">
            Qty : {item.quantity}
          </span>

        </div>

        <p className="mt-3 font-bold">
          {currency}
          {item.price}
        </p>

      </div>

    </div>

  )}

</div>

    {/* Price Details */}

    <div className="px-6 pb-6">

      <div className="rounded-xl border p-5">

        <h3 className="font-semibold mb-5">

          Price Details

        </h3>

        <div className="space-y-4">

          <div className="flex justify-between text-gray-600">
  <span>Subtotal</span>

  <span>
    {currency}
    {subtotal}
  </span>
</div>

         <div className="flex justify-between text-gray-600">
  <span>Delivery Charge</span>

  {deliveryCharge === 0 ? (
    <span className="font-semibold text-green-600">
      FREE
    </span>
  ) : (
    <span>
      {currency}
      {deliveryCharge}
    </span>
  )}
</div>

          {/* <div className="flex justify-between text-gray-600">

            <span>

              GST

            </span>

            <span className="text-green-600">

              Included

            </span>

          </div> */}

          <hr />

          <div className="flex justify-between text-xl font-bold">

            <span>

              Total Amount

            </span>

            <span>

              {currency}
              {totalAmount}

            </span>

          </div>

        </div>

      </div>

    </div>

    {/* Secure Checkout */}

    <div className="border-t bg-gray-50 px-6 py-5">

      <div className="flex items-center gap-3">

        <svg
          xmlns="http://www.w3.org/2000/svg"
          className="w-5 h-5 text-green-600"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth={2}
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M12 3l7 4v5c0 5-3.5 8-7 9-3.5-1-7-4-7-9V7l7-4z"
          />
        </svg>

        <div>

          <p className="font-medium">

            Secure Checkout

          </p>

          <p className="text-xs text-gray-500">

            Your payment and personal information are protected.

          </p>

        </div>

      </div>

    </div>

  </div>

  {appliedCoupon && (
    <div className="flex justify-between text-green-600">
      <span>Coupon Discount ({appliedCoupon.discount}%)</span>
      <span>-{currency}{Math.round((appliedCoupon.discount / 100) * subtotal)}</span>
    </div>
  )}

</div>
          </div>

        </div>

      </div>

      <div className="lg:hidden fixed bottom-0 left-0 right-0 bg-white border-t shadow-2xl z-50">

  <div className="flex items-center justify-between px-5 py-4">

    <div>

      <p className="text-xs text-gray-500">

        Total Amount

      </p>

      <h3 className="text-xl font-bold">

        {currency}
        {totalAmount}

      </h3>

    </div>

    <button
      onClick={handlePlaceOrder}
      disabled={loading || !selectedAddress}
      className={`px-8 py-3 rounded-xl text-white font-semibold transition
        ${
          loading || !selectedAddress
            ? "bg-gray-400"
            : "bg-black"
        }`}
    >
      {loading ? "Processing..." : "Place Order"}
    </button>

  </div>

</div>

      {/* Add Address Modal */}

      {showAddModal && (
  <AddAddressModal
  open={showAddModal}
  onClose={() => setShowAddModal(false)}
  onSuccess={async () => {
    await loadAddresses();
    setShowAddModal(false);
  }}
/>
)}

      {/* Edit Address Modal */}

     {editAddress && (
  <EditAddressModal
  open={!!editAddress}
  address={editAddress}
  onClose={() => setEditAddress(null)}
  onSuccess={async () => {
    await loadAddresses();
    setEditAddress(null);
  }}
/>
)}

    </div>
  );
};

export default BuyNow;