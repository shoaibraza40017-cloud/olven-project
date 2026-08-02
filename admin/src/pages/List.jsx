import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { backendUrl } from '../App'
import { toast } from 'react-toastify'
import { FaEdit, FaTrash } from "react-icons/fa";
import { useNavigate } from 'react-router-dom';

const List = ({ token }) => {

  // ===============================
  // ORIGINAL STATE (UNCHANGED LOGIC)
  // ===============================
  const [list, setList] = useState([])
  const navigate = useNavigate()
  const [accessoriesOrCloths, setAccessoriesOrCloths] = useState("Cloths")

  // ===============================
  // UI STATES (NEW – ONLY UI)
  // ===============================
  const [showConfirm, setShowConfirm] = useState(false)
  const [showSuccess, setShowSuccess] = useState(false)
  const [deleteId, setDeleteId] = useState(null)

  // ORIGINAL FILTER LOGIC (UNCHANGED)
  const clothingList = list.filter(item => item.accessories === 'Clothing');
  const accessoriesList = list.filter(item => item.accessories === 'Accessories');

  // ===============================
  // FETCH LIST (UNCHANGED)
  // ===============================
  const fetchList = async () => {
    try {
      const response = await axios.get(backendUrl + "/api/product/list")
      if (response.data.success) {
        setList(response.data.products)
      } else {
        toast.error(response.data.message)
      }
    } catch (error) {
      toast.error(error.message)
    }
  }

  // ===============================
  // DELETE PRODUCT (LOGIC SAME)
  // ===============================
  const removeProduct = async () => {
    try {
      const response = await axios.post(
        backendUrl + '/api/product/remove',
        { id: deleteId },
        { headers: { token } }
      )

      if (response.data.success) {
        await fetchList()

        // 🔥 CENTER SUCCESS MESSAGE
        setShowSuccess(true)
        setTimeout(() => setShowSuccess(false), 1500)
      } else {
        toast.error(response.data.message)
      }
    } catch (error) {
      toast.error(error.message)
    } finally {
      setShowConfirm(false)
      setDeleteId(null)
    }
  }

  useEffect(() => {
    fetchList()
  }, [])

  return (
    <div className="p-3 sm:p-6">

      <p className='mb-3 font-semibold'>ALL Products List</p>

      {/* Toggle Buttons */}
      <div className="flex w-full sm:w-[260px] my-5 border rounded overflow-hidden">
        <button
          onClick={() => setAccessoriesOrCloths("Cloths")}
          className={`w-1/2 py-2 ${
            accessoriesOrCloths === "Cloths"
              ? "bg-pink-500 text-white"
              : "bg-pink-200"
          }`}
        >
          Arif Products
        </button>
        <button
          onClick={() => setAccessoriesOrCloths("Accessories")}
          className={`w-1/2 py-2 ${
            accessoriesOrCloths === "Accessories"
              ? "bg-pink-500 text-white"
              : "bg-pink-200"
          }`}
        >
          Avish Products
        </button>
      </div>

      {/* TABLE */}
      {(accessoriesOrCloths === "Cloths" ? clothingList : accessoriesList).length > 0 ? (
        <div className="overflow-x-auto">
          <div className="min-w-[900px]">

            {/* Header */}
            <div className='grid grid-cols-[80px_2fr_1fr_1fr_1fr_80px_80px] bg-gray-100 p-2 text-sm font-semibold'>
              <span>Image</span>
              <span>Name</span>
              <span>Category</span>
              <span>Price</span>
              <span>Qty</span>
              <span className='text-center'>Delete</span>
              <span className='text-center'>Edit</span>
            </div>

            {/* Rows */}
            {(accessoriesOrCloths === "Cloths" ? clothingList : accessoriesList).map(item => (
              <div
                key={item._id}
                className='grid grid-cols-[80px_2fr_1fr_1fr_1fr_80px_80px] items-center p-2 border-b text-sm'
              >
                <img src={item.image?.[0]} className='w-14 h-14 object-cover rounded' />
                <p>{item.name}</p>
                <p>{item.category || item.accessoriessubCategory}</p>
                <p>₹{item.price}</p>
                <p>{item.availableQuantity}</p>

                {/* Delete */}
                <div className='flex justify-center'>
                  <FaTrash
                    className="text-red-500 cursor-pointer"
                    onClick={() => {
                      setDeleteId(item._id)
                      setShowConfirm(true)
                    }}
                  />
                </div>

                {/* Edit */}
                <div className='flex justify-center'>
                  <FaEdit
                    className="cursor-pointer"
                    onClick={() =>
                      navigate(`/editProduct/${item._id}`, { state: item })
                    }
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      ) : (
        <p className="text-sm text-gray-500">Nothing</p>
      )}

      {/* ================= CONFIRM DELETE MODAL ================= */}
      {showConfirm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
          <div className="bg-white rounded-lg p-6 w-[90%] max-w-[320px] animate-scale">
            <h3 className="text-lg font-semibold text-center">Delete Product</h3>
            <p className="text-sm text-gray-600 text-center mt-2">
              Are you sure you want to delete this product?
            </p>
            <div className="flex gap-4 mt-6">
              <button
                className="flex-1 py-2 bg-gray-200 rounded"
                onClick={() => setShowConfirm(false)}
              >
                Cancel
              </button>
              <button
                className="flex-1 py-2 bg-red-500 text-white rounded"
                onClick={removeProduct}
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ================= SUCCESS CENTER MESSAGE ================= */}
      {showSuccess && (
       <div className="fixed inset-0 z-50 flex items-center justify-center pointer-events-none">
          <div className="success-popup">
            <div className="success-icon">✓</div>
            <p className="success-text">Product removed successfully</p>
          </div>
        </div>
      )}

    </div>
  )
}

export default List