import axios from "axios";
import React, { useEffect, useMemo, useState } from "react";
import { backendUrl } from "../App";
import { toast } from "react-toastify";
import { FaEdit, FaTrash } from "react-icons/fa";
import { useNavigate } from "react-router-dom";

const List = ({ token }) => {
    // ===============================
  // STATE
  // ===============================
  const [list, setList] = useState([]);
  const [activeTab, setActiveTab] = useState("Clothing");
  const [loading, setLoading] = useState(false);

  // delete confirmation
  const [showConfirm, setShowConfirm] = useState(false);
  const [deleteId, setDeleteId] = useState(null);

  // success popup
  const [showSuccess, setShowSuccess] = useState(false);

  const navigate = useNavigate();

  // ===============================
  // FETCH PRODUCTS (FIXED)
  // ===============================
  const fetchList = async () => {
    try {
      setLoading(true);

      const res = await axios.get(
        `${backendUrl}/api/avish-products/avish-list`,
        { headers: { token } }
      );

      if (res.data?.success) {
        // ✅ FIX: correct response key
        setList(Array.isArray(res.data.products) ? res.data.products : []);
      } else {
        toast.error(res.data?.message || "Failed to load products");
        setList([]);
      }
    } catch (err) {
      toast.error(err.message || "Server error");
      setList([]);
    } finally {
      setLoading(false);
    }
  };

  // ===============================
  // NORMALIZE DATA (IMPORTANT)
  // ===============================
  const normalizedList = useMemo(() => {
    return list.map(item => {
      let accessoriesParsed = [];

      try {
        accessoriesParsed = JSON.parse(item.accessories || "[]");
      } catch (e) {
        accessoriesParsed = [];
      }

      return {
        ...item,
        isAccessory: accessoriesParsed.length > 0,
      };
    });
  }, [list]);

  // ===============================
  // FILTER LOGIC (FIXED)
  // ===============================
  const filteredList = useMemo(() => {
    return normalizedList.filter(item => {
      if (activeTab === "Clothing") {
        return !item.isAccessory;
      }
      return item.isAccessory;
    });
  }, [normalizedList, activeTab]);

  // ===============================
  // DELETE PRODUCT
  // ===============================
  const removeProduct = async () => {
    try {
      const res = await axios.post(
        `${backendUrl}/api/avish-products/avish-remove`,
        { id: deleteId },
        { headers: { token } }
      );

      if (res.data?.success) {
        setList(prev => prev.filter(p => p._id !== deleteId));

        setShowSuccess(true);
        setTimeout(() => setShowSuccess(false), 1500);
      } else {
        toast.error(res.data?.message || "Delete failed");
      }
    } catch (err) {
      toast.error(err.message || "Server error");
    } finally {
      setShowConfirm(false);
      setDeleteId(null);
    }
  };

  useEffect(() => {
    fetchList();
  }, []);

  // ===============================
  // UI
  // ===============================
  return (
    <div className="p-3 sm:p-6">
      <h2 className="text-lg font-semibold mb-4">ALL Products List</h2>

      {/* Toggle */}
      <div className="flex w-full sm:w-[260px] mb-5 rounded overflow-hidden border">
        {["Clothing", "Accessories"].map(type => (
          <button
            key={type}
            onClick={() => setActiveTab(type)}
            className={`w-1/2 py-2 text-sm sm:text-base transition ${
              activeTab === type
                ? "bg-pink-500 text-white"
                : "bg-pink-100"
            }`}
          >
            {type}
          </button>
        ))}
      </div>

      {/* Loading */}
      {loading && (
        <p className="text-sm text-gray-500">Loading products…</p>
      )}

      {/* Empty */}
      {!loading && filteredList.length === 0 && (
        <p className="text-sm text-gray-500">Nothing</p>
      )}

      {/* TABLE */}
      {filteredList.length > 0 && (
        <div className="overflow-x-auto">
          <div className="min-w-[900px]">
            {/* Header */}
            <div className="grid grid-cols-[80px_1.5fr_1fr_1fr_1fr_80px_80px] bg-gray-100 p-2 text-sm font-semibold">
              <span>Image</span>
              <span>Name</span>
              <span>Category</span>
              <span>Price</span>
              <span>Qty</span>
              <span className="text-center">Delete</span>
              <span className="text-center">Edit</span>
            </div>

            {/* Rows */}
            {filteredList.map(item => (
              <div
                key={item._id}
                className="grid grid-cols-[80px_1.5fr_1fr_1fr_1fr_80px_80px] items-center p-2 border-b text-sm"
              >
                <img
                  src={item.image?.[0]}
                  alt=""
                  className="w-14 h-14 object-cover rounded"
                />

                <p className="truncate">{item.name}</p>

                <p className="truncate">
                  {item.category ||
                    item.accessoriessubCategory ||
                    "—"}
                </p>

                <p>₹{item.price}</p>

                <p>{item.availableQuantity ?? "-"}</p>

                {/* Delete */}
                <div className="flex justify-center">
                  <FaTrash
                    className="text-red-500 cursor-pointer"
                    onClick={() => {
                      setDeleteId(item._id);
                      setShowConfirm(true);
                    }}
                  />
                </div>

                {/* Edit */}
                <div className="flex justify-center">
                  <FaEdit
                    className="cursor-pointer"
                    onClick={() =>
                      navigate(`/editProduct/${item._id}`, {
                        state: item,
                      })
                    }
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ================= CONFIRM MODAL ================= */}
      {showConfirm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
          <div className="bg-white rounded-lg p-6 w-[90%] max-w-[320px] animate-scaleIn">
            <h3 className="text-lg font-semibold text-center">
              Delete Product
            </h3>

            <p className="text-sm text-gray-600 text-center mt-2">
              This action cannot be undone. Are you sure?
            </p>

            <div className="flex gap-4 mt-6">
              <button
                className="flex-1 py-2 rounded bg-gray-200 hover:bg-gray-300"
                onClick={() => {
                  setShowConfirm(false);
                  setDeleteId(null);
                }}
              >
                Cancel
              </button>

              <button
                className="flex-1 py-2 rounded bg-red-500 text-white hover:bg-red-600"
                onClick={removeProduct}
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ================= SUCCESS CENTER POPUP ================= */}
      {showSuccess && (
        <div className="fixed inset-0 z-50 flex items-center justify-center pointer-events-none">
          <div className="success-popup">
            <div className="success-icon">✓</div>
            <p className="success-text">Product removed successfully</p>
          </div>
        </div>
       )}
    </div>
  );
};

export default List;