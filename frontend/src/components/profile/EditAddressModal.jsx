import React, { useEffect, useState } from "react";
import { Loader2, X } from "lucide-react";
import { toast } from "react-toastify";

import useUser from "../../hooks/useUser";
import { updateAddress } from "../../services/userService";

const EditAddressModal = ({
  open,
  onClose,
  address,
   onSuccess,
}) => {
  const { setUser } = useUser();

  const [loading, setLoading] = useState(false);
  const [checkingPincode, setCheckingPincode] = useState(false);
const [deliveryStatus, setDeliveryStatus] = useState(null);

  const [formData, setFormData] = useState({
    fullName: "",
    mobile: "",
    pincode: "",
    addressLine1: "",
    addressLine2: "",
    landmark: "",
    city: "",
    state: "",
    addressType: "Home",
    isDefault: false,
  });

  useEffect(() => {
    if (!address) return;

    setFormData({
      fullName: address.fullName || "",
      mobile: address.mobile || "",
      pincode: address.pincode || "",
      addressLine1: address.addressLine1 || "",
      addressLine2: address.addressLine2 || "",
      landmark: address.landmark || "",
      city: address.city || "",
      state: address.state || "",
      addressType: address.addressType || "Home",
      isDefault: address.isDefault || false,
    });
  }, [address]);

  useEffect(() => {
  if (address?.pincode?.length === 6) {
    verifyPincode(address.pincode);
  }
}, [address]);

  if (!open) return null;

  const changeHandler = (e) => {
    const { name, value, type, checked } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const submitHandler = async (e) => {
    e.preventDefault();

    if (!address || !address._id) {
      toast.error("Address not found.");
      return;
    }

    try {
      setLoading(true);

      const data = await updateAddress(
        address._id,
        formData
      );

      if (data.success) {
        setUser((prev) => ({
          ...prev,
          addresses: data.addresses,
        }));

        toast.success(data.message);
        await onSuccess?.(data.addresses);
        onClose();
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      console.error(error);

      toast.error(
        error.response?.data?.message ||
          error.message ||
          "Something went wrong."
      );
    } finally {
      setLoading(false);
    }
  };



  const verifyPincode = async (pincode) => {
  if (pincode.length !== 6) {
    setDeliveryStatus(null);
    return;
  }

  try {
    setCheckingPincode(true);

    const response = await fetch(
      `https://api.postalpincode.in/pincode/${pincode}`
    );

    const data = await response.json();

    if (
      data[0].Status === "Success" &&
      data[0].PostOffice?.length
    ) {
      const office = data[0].PostOffice[0];

      if (
        office.State.toLowerCase() === "maharashtra" &&
        office.District.toLowerCase() === "mumbai"
      ) {
        setFormData((prev) => ({
          ...prev,
          city: office.District,
          state: office.State,
        }));

        setDeliveryStatus({
          success: true,
          message:
            "✅ Delivery available in Mumbai, Maharashtra.",
        });
      } else {
        setDeliveryStatus({
          success: false,
          message:
            "❌ Delivery is not available at this address. We currently deliver only within Mumbai, Maharashtra.",
        });
      }
    } else {
      setDeliveryStatus({
        success: false,
        message: "Invalid pincode.",
      });
    }
  } catch (err) {
    setDeliveryStatus({
      success: false,
      message: "Unable to verify pincode.",
    });
  } finally {
    setCheckingPincode(false);
  }
};


  return (
    <div className="fixed inset-0 z-50 bg-black/50 flex items-end md:items-center justify-center">
      <div className="bg-white w-full md:max-w-2xl rounded-t-3xl md:rounded-2xl p-5 max-h-[95vh] overflow-y-auto">

        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-semibold">
            Edit Address
          </h2>

          <button onClick={onClose}>
            <X size={24} />
          </button>
        </div>

        <form
          onSubmit={submitHandler}
          className="space-y-4"
        >
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">

            <input
              type="text"
              name="fullName"
              placeholder="Full Name"
              value={formData.fullName}
              onChange={changeHandler}
              required
              className="border rounded-lg px-4 py-3"
            />

            <input
              type="text"
              name="mobile"
              placeholder="Phone Number"
              value={formData.mobile}
              onChange={changeHandler}
              required
              className="border rounded-lg px-4 py-3"
            />

            <div className="flex flex-col">
  <input
    type="text"
    name="pincode"
    placeholder="Pincode"
    value={formData.pincode}
    maxLength={6}
    required
    inputMode="numeric"
    pattern="[0-9]{6}"
    className="border rounded-lg px-4 py-3"
    onChange={(e) => {
      // Allow only numbers
      const value = e.target.value.replace(/\D/g, "");

      setFormData((prev) => ({
        ...prev,
        pincode: value,
      }));

      if (value.length === 6) {
        verifyPincode(value);
      } else {
        setDeliveryStatus(null);
      }
    }}
  />

  {/* Checking Loader */}
  {checkingPincode && (
    <p className="mt-2 text-sm text-gray-500 flex items-center gap-2">
      <Loader2 size={14} className="animate-spin" />
      Checking delivery availability...
    </p>
  )}

  {/* Delivery Status */}
  {deliveryStatus && (
    <div
      className={`mt-2 rounded-lg border px-3 py-2 text-sm font-medium ${
        deliveryStatus.success
          ? "border-green-200 bg-green-50 text-green-700"
          : "border-red-200 bg-red-50 text-red-700"
      }`}
    >
      {deliveryStatus.message}
    </div>
  )}
</div>

            <select
              name="addressType"
              value={formData.addressType}
              onChange={changeHandler}
              className="border rounded-lg px-4 py-3"
            >
              <option value="Home">Home</option>
              <option value="Work">Work</option>
              <option value="Other">Other</option>
            </select>

          </div>

          <input
            type="text"
            name="addressLine1"
            placeholder="House No., Building Name"
            value={formData.addressLine1}
            onChange={changeHandler}
            required
            className="w-full border rounded-lg px-4 py-3"
          />

          <input
            type="text"
            name="addressLine2"
            placeholder="Area, Street"
            value={formData.addressLine2}
            onChange={changeHandler}
            className="w-full border rounded-lg px-4 py-3"
          />

          <input
            type="text"
            name="landmark"
            placeholder="Landmark"
            value={formData.landmark}
            onChange={changeHandler}
            className="w-full border rounded-lg px-4 py-3"
          />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">

            <input
    name="city"
    value={formData.city}
    readOnly
    className="border rounded-lg px-4 py-3 bg-gray-100"
/>

<input
    name="state"
    value={formData.state}
    readOnly
    className="border rounded-lg px-4 py-3 bg-gray-100"
/>

          </div>

          <label className="flex items-center gap-3">
            <input
              type="checkbox"
              name="isDefault"
              checked={formData.isDefault}
              onChange={changeHandler}
            />

            Set as default address
          </label>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-black text-white rounded-lg py-3 hover:bg-gray-900 disabled:opacity-60"
          >
            {loading ? (
              <span className="flex items-center justify-center gap-2">
                <Loader2
                  size={18}
                  className="animate-spin"
                />
                Updating...
              </span>
            ) : (
              "Update Address"
            )}
          </button>

        </form>

      </div>
    </div>
  );
};

export default EditAddressModal;