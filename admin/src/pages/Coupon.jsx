import React, { useState, useEffect } from "react";
import { backendUrl } from '../App'
import axios from "axios";
 
const Coupon = ({ token }) => {
  const [code, setCode] = useState("");
  const [discount, setDiscount] = useState("");
  const [expiry, setExpiry] = useState("");
  const [coupons, setCoupons] = useState([]);
  const [message, setMessage] = useState("");
 
  // Fetch all coupons
  const fetchCoupons = async () => {
    try {
      const res = await axios.get(backendUrl+"/api/coupons", {
        headers: { token },
      });
      // console.log("API response:", res.data);
      setCoupons(res.data.coupons);
    } catch (err) {
      console.error("Fetch error:", err);
      setMessage("Failed to load coupons");
    }
  };
 
  // Create new coupon
  const createCoupon = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post(backendUrl+
        "/api/coupons",
        { code, discount, expiry },
        { headers: { token } }
      );
      setMessage(res.data.message);
      setCode("");
      setDiscount("");
      setExpiry("");
      fetchCoupons();
    } catch (err) {
      console.error(err);
      setMessage(err.response?.data?.error || "Error creating coupon");
    }
  };
 
  // Delete a coupon
  const deleteCoupon = async (id) => {
    try {
      await axios.delete(backendUrl+`/api/coupons/${id}`, {
        headers: { token },
      });
      setMessage("Coupon deleted successfully");
      fetchCoupons();
    } catch (err) {
      console.error(err);
      setMessage("Failed to delete coupon");
    }
  };
 
  useEffect(() => {
    fetchCoupons();
  }, []);
 
  return (
    <div className="p-6 max-w-3xl mx-auto">
      <h2 className="text-2xl font-bold mb-4 text-center">Coupon Management</h2>
 
      {message && (
        <p className="text-center text-blue-600 font-medium mb-4">{message}</p>
      )}
 
      {/* Create Coupon Form */}
      <form onSubmit={createCoupon} className="space-y-4 mb-8 border p-4 rounded shadow">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <input
            type="text"
            placeholder="Coupon Code"
            value={code}
            onChange={(e) => setCode(e.target.value)}
            required
            className="border p-2 rounded w-full"
          />
          <input
            type="number"
            placeholder="Discount %"
            value={discount}
            onChange={(e) => setDiscount(e.target.value)}
            required
            className="border p-2 rounded w-full"
          />
          <input
            type="date"
            placeholder="Expiry Date"
            value={expiry}
            onChange={(e) => setExpiry(e.target.value)}
            required
            className="border p-2 rounded w-full"
          />
        </div>
        <button
          type="submit"
          className="mt-4 bg-black text-white px-6 py-2 rounded"
        >
          Create Coupon
        </button>
      </form>
 
      {/* List of Coupons */}
      <div>
        <h3 className="text-xl font-semibold mb-3">Existing Coupons</h3>
        {coupons.length === 0 ? (
          <p>No coupons created yet.</p>
        ) : (
          <div className="space-y-3">
            {coupons.map((coupon) => (
              <div
                key={coupon._id}
                className="border p-3 rounded flex justify-between items-center"
              >
                <div>
                  <p className="font-bold text-lg">{coupon.code}</p>
                  <p>Discount: {coupon.discount}%</p>
                  <p>
                    Expiry:{" "}
                    <span
                      className={
                        new Date(coupon.expiry) < new Date()
                          ? "text-red-500"
                          : "text-green-600"
                      }
                    >
                      {new Date(coupon.expiry).toLocaleDateString()}
                    </span>
                  </p>
                </div>
                <button
                  onClick={() => deleteCoupon(coupon._id)}
                  className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded"
                >
                  Delete
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
 
export default Coupon;