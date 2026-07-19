import React, { useEffect, useState } from "react";
import { Loader2, X } from "lucide-react";
import { toast } from "react-toastify";

import useUser from "../../hooks/useUser";
import { updateAddress } from "../../services/userService";

const EditAddressModal = ({
  open,
  onClose,
  address,
}) => {
  const { setUser } = useUser();

  const [loading, setLoading] = useState(false);

  const [formData, setFormData] = useState({
    fullName: "",
    phone: "",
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
      phone: address.phone || "",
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
              name="phone"
              placeholder="Phone Number"
              value={formData.phone}
              onChange={changeHandler}
              required
              className="border rounded-lg px-4 py-3"
            />

            <input
              type="text"
              name="pincode"
              placeholder="Pincode"
              value={formData.pincode}
              onChange={changeHandler}
              required
              className="border rounded-lg px-4 py-3"
            />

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
              type="text"
              name="city"
              placeholder="City"
              value={formData.city}
              onChange={changeHandler}
              required
              className="border rounded-lg px-4 py-3"
            />

            <input
              type="text"
              name="state"
              placeholder="State"
              value={formData.state}
              onChange={changeHandler}
              required
              className="border rounded-lg px-4 py-3"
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