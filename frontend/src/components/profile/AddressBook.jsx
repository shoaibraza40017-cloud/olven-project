import React, { useState } from "react";
import {
  Plus,
  MapPin,
  Pencil,
  Trash2,
  Star,
  Loader2,
} from "lucide-react";
import { toast } from "react-toastify";

import useUser from "../../hooks/useUser";

import {
  deleteAddress,
  setDefaultAddress,
} from "../../services/userService";

import AddAddressModal from "./AddAddressModal";
import EditAddressModal from "./EditAddressModal";

const AddressBook = () => {
  const { user, setUser } = useUser();

  const [openAddModal, setOpenAddModal] = useState(false);

  const [openEditModal, setOpenEditModal] = useState(false);

  const [selectedAddress, setSelectedAddress] = useState(null);

  const [loadingId, setLoadingId] = useState("");

  const addresses = user?.addresses || [];

  const deleteHandler = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this address?"
    );

    if (!confirmDelete) return;

    try {
      setLoadingId(id);

      const data = await deleteAddress(id);

      if (data.success) {
        setUser((prev) => ({
          ...prev,
          addresses: data.addresses,
        }));

        toast.success(data.message);
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      toast.error(error.message);
    } finally {
      setLoadingId("");
    }
  };

  const defaultHandler = async (id) => {
    try {
      setLoadingId(id);

      const data = await setDefaultAddress(id);

      if (data.success) {
        setUser((prev) => ({
          ...prev,
          addresses: data.addresses,
        }));

        toast.success(data.message);
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      toast.error(error.message);
    } finally {
      setLoadingId("");
    }
  };

  return (
    <>
      <div className="bg-white rounded-xl border border-gray-200 p-5">

        {/* Header */}

        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">

          <div>

            <h2 className="text-xl font-semibold text-gray-900">
              Address Book
            </h2>

            <p className="text-sm text-gray-500 mt-1">
              Manage your delivery addresses.
            </p>

          </div>

          <button
            onClick={() => setOpenAddModal(true)}
            className="flex items-center justify-center gap-2 rounded-lg bg-black text-white px-5 py-3 text-sm font-medium hover:bg-gray-900 transition"
          >
            <Plus size={18} />

            Add Address
          </button>

        </div>

        {/* Empty State */}

        {addresses.length === 0 && (

          <div className="border-2 border-dashed border-gray-200 rounded-xl mt-8 py-14 px-6 text-center">

            <MapPin
              size={48}
              className="mx-auto text-gray-400"
            />

            <h3 className="mt-5 text-lg font-semibold">
              No Address Found
            </h3>

            <p className="text-gray-500 text-sm mt-2">
              Add your first delivery address to continue shopping.
            </p>

            <button
              onClick={() => setOpenAddModal(true)}
              className="mt-6 rounded-lg bg-black text-white px-6 py-3"
            >
              Add Address
            </button>

          </div>

        )}

        {/* Address List */}

        {addresses.length > 0 && (
          <div className="mt-8 space-y-5">
                        {addresses.map((address) => (
              <div
                key={address._id}
                className="rounded-xl border border-gray-200 p-5 hover:border-black transition"
              >
                {/* Top */}

                <div className="flex flex-wrap items-start justify-between gap-4">

                  <div>

                    <div className="flex flex-wrap gap-2">

                      <span className="rounded-full bg-gray-100 px-3 py-1 text-xs font-medium">

                        {address.addressType}

                      </span>

                      {address.isDefault && (
                        <span className="rounded-full bg-green-100 text-green-700 px-3 py-1 text-xs font-medium">

                          Default

                        </span>
                      )}

                    </div>

                    <h3 className="mt-4 text-lg font-semibold">

                      {address.fullName}

                    </h3>

                    <p className="mt-1 text-sm text-gray-600">

                      +91 {address.phone}

                    </p>

                  </div>

                </div>

                {/* Address */}

                <div className="mt-5 text-sm leading-7 text-gray-700">

                  <p>{address.addressLine1}</p>

                  {address.addressLine2 && (
                    <p>{address.addressLine2}</p>
                  )}

                  {address.landmark && (
                    <p>Landmark : {address.landmark}</p>
                  )}

                  <p>
                    {address.city}, {address.state}
                  </p>

                  <p>{address.pincode}</p>

                </div>

                {/* Actions */}

                <div className="mt-6 flex flex-wrap gap-3">

                  <button
                    onClick={() => {
                      setSelectedAddress(address);
                      setOpenEditModal(true);
                    }}
                    className="flex items-center gap-2 rounded-lg border border-gray-300 px-4 py-2 text-sm font-medium hover:bg-gray-100 transition"
                  >
                    <Pencil size={16} />

                    Edit
                  </button>

                  <button
                    onClick={() =>
                      deleteHandler(address._id)
                    }
                    disabled={loadingId === address._id}
                    className="flex items-center gap-2 rounded-lg border border-red-200 text-red-600 px-4 py-2 text-sm font-medium hover:bg-red-50 transition disabled:opacity-60"
                  >
                    {loadingId === address._id ? (
                      <Loader2
                        size={16}
                        className="animate-spin"
                      />
                    ) : (
                      <Trash2 size={16} />
                    )}

                    Delete
                  </button>

                  {!address.isDefault && (

                    <button
                      onClick={() =>
                        defaultHandler(address._id)
                      }
                      disabled={loadingId === address._id}
                      className="flex items-center gap-2 rounded-lg bg-black text-white px-4 py-2 text-sm font-medium hover:bg-gray-900 transition disabled:opacity-60"
                    >
                      {loadingId === address._id ? (
                        <Loader2
                          size={16}
                          className="animate-spin"
                        />
                      ) : (
                        <Star size={16} />
                      )}

                      Set Default
                    </button>

                  )}

                </div>

              </div>
            ))}

          </div>
        )}

      </div>
            {/* Add Address Modal */}

      <AddAddressModal
        open={openAddModal}
        onClose={() => setOpenAddModal(false)}
      />

      {/* Edit Address Modal */}

      <EditAddressModal
        open={openEditModal}
        address={selectedAddress}
        onClose={() => {
          setOpenEditModal(false);
          setSelectedAddress(null);
        }}
      />
    </>
  );
};

export default AddressBook;