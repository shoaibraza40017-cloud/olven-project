import { useState, useEffect, useContext } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { AvishShopContext } from "../context/AvishShopContext";
import { toast } from "react-toastify";

const Checkout = () => {
  const navigate = useNavigate();
  const token = localStorage.getItem("token");
  const [loading, setLoading] = useState(false);

  const {
    getCartAmount,
    backendUrl,
  } = useContext(AvishShopContext);

  const [paymentMethod, setPaymentMethod] = useState("COD");

  const [address, setAddress] = useState({
    name: "",
    phone: "",
    address: "",
    city: "",
    state: "",
    pincode: "",
  });

  const amount = getCartAmount() + 10; // ₹10 delivery

  // 🔐 Guard
  if (!token) {
    navigate("/login");
    return null;
  }

  // 📦 PLACE ORDER
  const handlePlaceOrder = async () => {
  if (loading) return;

  if (!address.name || !address.phone || !address.address || !address.pincode) {
    toast.error("Please fill all delivery details");
    return;
  }

  try {
    setLoading(true);

    if (paymentMethod === "COD") {
      const { data } = await axios.post(
        `${backendUrl}/api/avish-orders/place-avish`,
        { address, amount },
        { headers: { Authorization: `Bearer ${token}` } }
      );

      navigate(`/orders/${data.orderId}`);
    }

  } catch (err) {
    toast.error(err.response?.data?.message || "Checkout failed");
    setLoading(false);
  }
};

useEffect(() => {
  axios.get(
    `${backendUrl}/api/avish-cart/get`,
    { headers: { Authorization: `Bearer ${token}` } }
  ).catch(() => {
    toast.error("Cart is empty");
    navigate("/avish-cart");
  });
}, []);

  // 💳 RAZORPAY FLOW
  const startRazorpay = async () => {
    const { data } = await axios.post(
      `${backendUrl}/api/avish-orders/razorpay-avish`,
      {
        address,
        amount,
      },
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );

    const options = {
      key: import.meta.env.VITE_RAZORPAY_KEY_ID,
      amount: data.order.amount,
      currency: "INR",
      order_id: data.order.id,

      handler: async function (response) {
        await axios.post(
          `${backendUrl}/api/avish-orders/verifyRazorpay-avish`,
          {
            razorpay_order_id: response.razorpay_order_id,
            razorpay_payment_id: response.razorpay_payment_id,
            razorpay_signature: response.razorpay_signature,
            orderId: data.mongoOrderId,
          },
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );

        navigate("/order-success");
      },
    };

    new window.Razorpay(options).open();
  };

  return (
    <div className="min-h-screen bg-gray-50 py-10">
      <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-8 px-4">

        {/* LEFT SECTION */}
        <div className="lg:col-span-2 space-y-6">

          {/* ADDRESS */}
          <div className="bg-white rounded-xl shadow p-6">
            <h2 className="text-lg font-semibold mb-4">
              Delivery Address
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <input className="input" placeholder="Full Name"
                onChange={e => setAddress({ ...address, name: e.target.value })} />
              <input className="input" placeholder="Phone Number"
                onChange={e => setAddress({ ...address, phone: e.target.value })} />
              <textarea className="input md:col-span-2" rows="3"
                placeholder="Full Address"
                onChange={e => setAddress({ ...address, address: e.target.value })} />
              <input className="input" placeholder="City"
                onChange={e => setAddress({ ...address, city: e.target.value })} />
              <input className="input" placeholder="State"
                onChange={e => setAddress({ ...address, state: e.target.value })} />
              <input className="input md:col-span-2" placeholder="Pincode"
                onChange={e => setAddress({ ...address, pincode: e.target.value })} />
            </div>
          </div>

          {/* PAYMENT */}
          <div className="bg-white rounded-xl shadow p-6">
            <h2 className="text-lg font-semibold mb-4">
              Payment Method
            </h2>

            <div className="space-y-3">
              <label className="flex items-center gap-3 p-4 border rounded-lg cursor-pointer hover:border-black">
                <input
                  type="radio"
                  checked={paymentMethod === "COD"}
                  onChange={() => setPaymentMethod("COD")}
                />
                <span>Cash on Delivery</span>
              </label>

              <label className="flex items-center gap-3 p-4 border rounded-lg cursor-pointer hover:border-black">
                <input
                  type="radio"
                  checked={paymentMethod === "ONLINE"}
                  onChange={() => setPaymentMethod("ONLINE")}
                />
                <span>Online Payment (UPI / Card)</span>
              </label>
            </div>
          </div>
        </div>

        {/* RIGHT SECTION */}
        <div className="bg-white rounded-xl shadow p-6 h-fit">
          <h2 className="text-lg font-semibold mb-4">
            Order Summary
          </h2>

          <div className="flex justify-between text-sm mb-2">
            <span>Subtotal</span>
            <span>₹{getCartAmount()}</span>
          </div>

          <div className="flex justify-between text-sm mb-2">
            <span>Delivery</span>
            <span>₹10</span>
          </div>

          <hr className="my-3" />

          <div className="flex justify-between font-semibold text-lg">
            <span>Total</span>
            <span>₹{amount}</span>
          </div>

            <button
                disabled={loading}
                onClick={handlePlaceOrder}
                className={`mt-6 w-full py-3 rounded-lg transition
                    ${loading ? "bg-gray-400 cursor-not-allowed" : "bg-black hover:bg-gray-800 text-white"}`}
                >
                {loading ? "Placing Order..." : "Place Order"}
            </button>
        </div>

      </div>
    </div>
  );
};

export default Checkout;