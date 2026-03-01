import React from "react";

export default function PlaceOrder() {
  const currency = "₹";

  const address = JSON.parse(
    localStorage.getItem("deliveryAddress")
  );

  const cartTotal = Number(
    localStorage.getItem("cartTotal") || 0
  );

  return (
    <div className="max-w-4xl mx-auto px-4 py-16">
      <h1 className="text-2xl font-semibold mb-6">
        Order Summary
      </h1>

      <div className="border p-6 mb-6">
        <h3 className="font-semibold mb-2">Delivery Address</h3>
        <p>{address.name}</p>
        <p>{address.street}</p>
        <p>
          {address.city} - {address.pincode}
        </p>
        <p>{address.phone}</p>
      </div>

      <div className="border p-6">
        <h3 className="font-semibold mb-2">Payment</h3>
        <p>Total Amount: {currency}{cartTotal}</p>

        <button className="mt-4 bg-green-600 text-white py-3 px-6">
          PAY NOW (COD / Razorpay later)
        </button>
      </div>
    </div>
  );
}