import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Address() {
  const navigate = useNavigate();

  const [address, setAddress] = useState({
    name: "",
    phone: "",
    street: "",
    city: "",
    state: "",
    pincode: "",
  });

  const handleChange = (e) => {
    setAddress({ ...address, [e.target.name]: e.target.value });
  };

  const handleSubmit = () => {
    if (
      !address.name ||
      !address.phone ||
      !address.street ||
      !address.city ||
      !address.pincode
    ) {
      alert("Please fill all fields");
      return;
    }

    localStorage.setItem("deliveryAddress", JSON.stringify(address));
    navigate("/place-order");
  };

  return (
    <div className="max-w-3xl mx-auto px-4 py-16">
      <h1 className="text-2xl font-semibold mb-8">
        Delivery Address
      </h1>

      <div className="grid gap-4">
        <input
          name="name"
          placeholder="Full Name"
          className="border p-3"
          onChange={handleChange}
        />
        <input
          name="phone"
          placeholder="Phone Number"
          className="border p-3"
          onChange={handleChange}
        />
        <input
          name="street"
          placeholder="Street Address"
          className="border p-3"
          onChange={handleChange}
        />
        <input
          name="city"
          placeholder="City"
          className="border p-3"
          onChange={handleChange}
        />
        <input
          name="state"
          placeholder="State"
          className="border p-3"
          onChange={handleChange}
        />
        <input
          name="pincode"
          placeholder="Pincode"
          className="border p-3"
          onChange={handleChange}
        />

        <button
          onClick={handleSubmit}
          className="mt-6 bg-black text-white py-4"
        >
          PLACE ORDER
        </button>
      </div>
    </div>
  );
}