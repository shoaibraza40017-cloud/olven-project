import React, { useContext } from "react";
import { AvishShopContext } from "../context/AvishShopContext";
import Title from "./Title";

const CartTotal = () => {
  const {
    currency,
    delivery_fee,
    getCartAmount,
    appliedCoupon,
  } = useContext(AvishShopContext);

  const subTotal = getCartAmount();
  const discount = appliedCoupon
    ? Math.round((appliedCoupon.discount / 100) * subTotal)
    : 0;
  const total = subTotal === 0 ? 0 : subTotal + delivery_fee - discount;

  return (
    <div className="w-full">
      <div className="text-2xl">
        <Title text1={"CART"} text2={"TOTAL"} />
      </div>

      <div className="flex flex-col gap-2 mt-2 text-sm">
        <div className="flex justify-between">
          <p>SubTotal</p>
          <p>{currency} {subTotal}.00</p>
        </div>

        {appliedCoupon && (
          <>
            <hr />
            <div className="flex justify-between">
              <p>Discount ({appliedCoupon.code})</p>
              <p>- {currency}{discount}.00</p>
            </div>
          </>
        )}

        <hr />
        <div className="flex justify-between">
          <p>Shipping Fee</p>
          <p>{currency} {delivery_fee}.00</p>
        </div>

        <hr />
        <div className="flex justify-between font-bold">
          <p>Total</p>
          <p>{currency} {total}.00</p>
        </div>
      </div>
    </div>
  );
};

export default CartTotal;