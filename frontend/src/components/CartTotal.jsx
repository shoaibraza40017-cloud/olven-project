import React, { useContext } from "react";
import { ShopContext } from "../context/ShopContext";
import Title from "./Title";
import { motion, AnimatePresence } from "framer-motion";

const FREE_DELIVERY_LIMIT = 1499;

const CartTotal = () => {
  const {
    currency,
    delivery_fee,
    getCartAmount,
    appliedCoupon,
  } = useContext(ShopContext);

  const subTotal = getCartAmount();

  const discount = appliedCoupon
    ? Math.round(
        (appliedCoupon.discount / 100) * subTotal
      )
    : 0;

  const shippingFee =
    subTotal === 0
      ? 0
      : subTotal >= FREE_DELIVERY_LIMIT
      ? 0
      : delivery_fee;

  const total =
    subTotal === 0
      ? 0
      : subTotal + shippingFee - discount;

  const itemVariants = {
    hidden: {
      x: -20,
      opacity: 0,
    },
    visible: {
      x: 0,
      opacity: 1,
      transition: {
        type: "spring",
        stiffness: 100,
        damping: 12,
      },
    },
  };

  const totalVariants = {
    hidden: {
      scale: 0.8,
      opacity: 0,
    },
    visible: {
      scale: 1,
      opacity: 1,
      transition: {
        type: "spring",
        stiffness: 200,
        damping: 15,
      },
    },
  };

  return (
    <motion.div
      initial="hidden"
      animate="visible"
      className="w-full bg-gradient-to-br from-gray-50 to-white rounded-2xl p-6"
    >
      <div className="mb-4">
        <Title text1="CART" text2="TOTAL" />
      </div>

      {/* FREE DELIVERY MESSAGE */}

      {subTotal > 0 && (
        <motion.div
          initial={{
            opacity: 0,
            y: -10,
          }}
          animate={{
            opacity: 1,
            y: 0,
          }}
          className={`mb-5 rounded-xl border p-4 text-sm ${
            subTotal >= FREE_DELIVERY_LIMIT
              ? "border-green-200 bg-green-50 text-green-700"
              : "border-orange-200 bg-orange-50 text-orange-700"
          }`}
        >
          {subTotal >= FREE_DELIVERY_LIMIT ? (
            <div className="flex items-center gap-2">
              🎉
              <span>
                Congratulations! You have unlocked
                <strong> FREE Delivery.</strong>
              </span>
            </div>
          ) : (
            <div className="flex items-center gap-2">
              🚚
              <span>
                Add{" "}
                <strong>
                  {currency}
                  {FREE_DELIVERY_LIMIT - subTotal}
                </strong>{" "}
                more to get
                <strong> FREE Delivery.</strong>
              </span>
            </div>
          )}
        </motion.div>
      )}

      <div className="space-y-3 text-sm sm:text-base">

        {/* SUBTOTAL */}

        <motion.div
          variants={itemVariants}
          className="flex justify-between items-center py-2"
        >
          <span className="text-gray-600">
            Subtotal
          </span>

          <motion.span
            className="font-medium"
            key={subTotal}
            initial={{
              scale: 1.2,
            }}
            animate={{
              scale: 1,
            }}
          >
            {currency}
            {subTotal}.00
          </motion.span>
        </motion.div>

        <motion.hr variants={itemVariants} />

        {/* DISCOUNT */}

        <AnimatePresence>
          {appliedCoupon && (
            <>
              <motion.div
                variants={itemVariants}
                initial="hidden"
                animate="visible"
                exit={{
                  opacity: 0,
                }}
                className="flex justify-between items-center py-2 text-green-600"
              >
                <span>
                  Discount (
                  {appliedCoupon.code})
                </span>

                <span className="font-medium">
                  - {currency}
                  {discount}.00
                </span>
              </motion.div>

              <motion.hr
                variants={itemVariants}
              />
            </>
          )}
        </AnimatePresence>

        {/* SHIPPING */}

        <motion.div
          variants={itemVariants}
          className="flex justify-between items-center py-2"
        >
          <span className="text-gray-600">
            Delivery Charge
          </span>

          {shippingFee === 0 &&
          subTotal >=
            FREE_DELIVERY_LIMIT ? (
            <motion.span
              className="font-semibold text-green-600"
              initial={{
                scale: 1.2,
              }}
              animate={{
                scale: 1,
              }}
            >
              FREE
            </motion.span>
          ) : (
            <motion.span className="font-medium">
              {currency}
              {shippingFee}.00
            </motion.span>
          )}
        </motion.div>

        <motion.hr variants={itemVariants} />

        {/* GST */}

        {/* <motion.div
          variants={itemVariants}
          className="flex justify-between items-center py-2"
        >
          <span className="text-gray-600">
            GST
          </span>

          <span className="font-medium text-green-600">
            Included
          </span>
        </motion.div> */}

        <motion.hr variants={itemVariants} />

        {/* TOTAL */}

        <motion.div
          variants={totalVariants}
          className="flex justify-between items-center py-3"
        >
          <span className="text-lg font-bold">
            Total Amount
          </span>

          <motion.span
            className="text-xl font-bold"
            key={total}
            animate={{
              scale: [1, 1.05, 1],
            }}
            transition={{
              duration: 0.4,
            }}
          >
            {currency}
            {total}.00
          </motion.span>
        </motion.div>
      </div>

      {/* MOBILE SUMMARY */}

      <motion.div
        initial={{
          opacity: 0,
          y: 10,
        }}
        animate={{
          opacity: 1,
          y: 0,
        }}
        transition={{
          delay: 0.3,
        }}
        className="mt-5 p-3 bg-gray-100 rounded-xl flex justify-around text-xs sm:hidden"
      >
        <div className="text-center">
          <div className="text-gray-500">
            Subtotal
          </div>

          <div className="font-semibold">
            {currency}
            {subTotal}
          </div>
        </div>

        <div className="text-center">
          <div className="text-gray-500">
            Delivery
          </div>

          <div className="font-semibold text-green-600">
            {shippingFee === 0 &&
            subTotal >=
              FREE_DELIVERY_LIMIT
              ? "FREE"
              : `${currency}${shippingFee}`}
          </div>
        </div>

        {appliedCoupon && (
          <div className="text-center">
            <div className="text-gray-500">
              Discount
            </div>

            <div className="font-semibold text-green-600">
              -{currency}
              {discount}
            </div>
          </div>
        )}
      </motion.div>
    </motion.div>
  );
};

export default CartTotal;