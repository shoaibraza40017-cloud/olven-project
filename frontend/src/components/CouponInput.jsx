import React, { useContext, useState } from 'react';
import axios from 'axios';
import { ShopContext } from '../context/ShopContext';
import { toast } from 'react-toastify';
 
const CouponInput = () => {
  const { backendUrl, token, appliedCoupon, setAppliedCoupon } = useContext(ShopContext);
  const [code, setCode] = useState('');
 
  const handleApplyCoupon = async () => {
    try {
      const res = await axios.get(`${backendUrl}/api/coupons/validate/${code}`, {
        headers: { token }
      });
 
      if (res.data.valid) {
        setAppliedCoupon({ code: code.toUpperCase(), discount: res.data.discount });
        toast.success(`Coupon applied! ${res.data.discount}% OFF`);
        setCode('');
      }
    } catch (err) {
      setAppliedCoupon(null);
      toast.error(err.response?.data?.error || 'Invalid coupon');
    }
  };
 
  const handleRemoveCoupon = () => {
    setAppliedCoupon(null);
    toast.info("Coupon removed");
  };
 
  return (
    <div className="my-4">
      {appliedCoupon ? (
        <div className="flex justify-between items-center text-sm text-green-600 border p-2 rounded">
          <p>
            Applied Coupon: <b>{appliedCoupon.code}</b> ({appliedCoupon.discount}% OFF)
          </p>
          <button
            onClick={handleRemoveCoupon}
            className="text-red-500 hover:underline text-xs ml-4"
          >
            Remove
          </button>
        </div>
      ) : (
        <div className="flex gap-2 items-center">
          <input
            type="text"
            value={code}
            onChange={(e) => setCode(e.target.value)}
            placeholder="Enter coupon code"
            className="border p-2 rounded w-[60%]"
          />
          <button
            onClick={handleApplyCoupon}
            className="bg-black text-white px-4 py-2 rounded text-sm"
          >
            Apply
          </button>
        </div>
      )}
    </div>
  );
};
 
export default CouponInput
 