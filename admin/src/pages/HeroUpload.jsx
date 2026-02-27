import React, { useState } from "react";
import axios from "axios";
import { backendUrl } from "../App";

const HeroUpload = () => {
  const [image, setImage] = useState(null);
  const [preview, setPreview] = useState("");
  const [title, setTitle] = useState("");
  const [subtitle, setSubtitle] = useState("");
  const [loading, setLoading] = useState(false);
  const [showPreview, setShowPreview] = useState(false);

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    setImage(file);
    setPreview(URL.createObjectURL(file));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!image) {
      alert("Please select an image");
      return;
    }

    const formData = new FormData();
    formData.append("image", image);
    formData.append("title", title);
    formData.append("subtitle", subtitle);

    try {
      setLoading(true);

      const res = await axios.post(
        `${backendUrl}/api/admin/hero`,
        formData,
        {
          headers: {
            token: localStorage.getItem("adminToken"), // 🔐 SAME AUTH
            "Content-Type": "multipart/form-data"
          }
        }
      );

      if (res.data.success) {
        alert(res.data.message || "Hero banner updated successfully");

        // Reset
        setImage(null);
        setPreview("");
        setTitle("");
        setSubtitle("");
      } else {
        alert(res.data.message);
      }

    } catch (err) {
      alert(err.response?.data?.message || "Upload failed");
    } finally {
      setLoading(false);
      setShowPreview(false);
    }
  };

  return (
    <div className="max-w-2xl mx-auto p-6 bg-white shadow-lg rounded-lg">
      <h2 className="text-2xl font-semibold mb-6">Update Hero Banner</h2>

      <form onSubmit={handleSubmit} className="space-y-5">

        {/* Image Upload */}
        <div>
          <label className="block text-sm font-medium mb-1">
            Hero Image
          </label>
          <input
            type="file"
            accept="image/*"
            onChange={handleImageChange}
            className="w-full border rounded p-2"
            required
          />
        </div>

        {/* Image Preview Box */}
        {preview && (
          <div className="relative">
            <img
              src={preview}
              alt="Hero Preview"
              className="w-full h-56 object-contain bg-gray-100 rounded"
            />
            <button
              type="button"
              onClick={() => setShowPreview(true)}
              className="absolute top-2 right-2 bg-black text-white text-xs px-3 py-1 rounded"
            >
              Preview
            </button>
          </div>
        )}

        {/* Title */}
        <input
          type="text"
          placeholder="Hero Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className="w-full border p-3 rounded"
        />

        {/* Subtitle */}
        <input
          type="text"
          placeholder="Hero Subtitle"
          value={subtitle}
          onChange={(e) => setSubtitle(e.target.value)}
          className="w-full border p-3 rounded"
        />

        {/* Submit */}
        <button
          type="submit"
          disabled={loading}
          className="w-full bg-black text-white py-3 rounded hover:bg-gray-800 transition"
        >
          {loading ? "Uploading..." : "Update Hero"}
        </button>
      </form>

      {/* 🔥 PREVIEW MODAL */}
      {showPreview && (
        <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg max-w-4xl w-full relative overflow-hidden">

            <button
              onClick={() => setShowPreview(false)}
              className="absolute top-3 right-3 bg-black text-white px-3 py-1 rounded"
            >
              ✕
            </button>

            <div
              className="h-[400px] flex flex-col justify-center items-center text-center px-6"
              style={{
                backgroundImage: `url(${preview})`,
                backgroundSize: "cover",
                backgroundPosition: "center"
              }}
            >
              {title && (
                <h1 className="text-4xl font-bold text-white drop-shadow-lg">
                  {title}
                </h1>
              )}
              {subtitle && (
                <p className="text-lg mt-2 text-white drop-shadow">
                  {subtitle}
                </p>
              )}
            </div>

          </div>
        </div>
      )}
    </div>
  );
};

export default HeroUpload;