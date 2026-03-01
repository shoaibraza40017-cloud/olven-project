import React, { useEffect, useState } from "react";
import axios from "axios";
import { backendUrl } from "../App";

const HeroUploadCard = ({ sequence, existingHero, onUpdated }) => {
  const [image, setImage] = useState(null);
  const [preview, setPreview] = useState("");
  const [title, setTitle] = useState("");
  const [subtitle, setSubtitle] = useState("");
  const [loading, setLoading] = useState(false);
  const [showPreview, setShowPreview] = useState(false);

  // 🔥 LOAD EXISTING DATA
  useEffect(() => {
    if (existingHero) {
      setTitle(existingHero.title || "");
      setSubtitle(existingHero.subtitle || "");
      setPreview(`${backendUrl}/uploads/hero/${existingHero.image}`);
    }
  }, [existingHero]);

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    setImage(file);
    setPreview(URL.createObjectURL(file));
  };

  const handleSubmit = async () => {
    if (!image && !title && !subtitle) {
      return alert("Nothing to update");
    }

    const formData = new FormData();
    if (image) formData.append("image", image);
    formData.append("title", title);
    formData.append("subtitle", subtitle);
    formData.append("sequence", sequence);

    try {
      setLoading(true);

      const res = await axios.post(
        `${backendUrl}/api/admin/hero`,
        formData,
        {
          headers: {
            token: localStorage.getItem("adminToken"),
            "Content-Type": "multipart/form-data"
          }
        }
      );

      alert(res.data.message);
      setImage(null);
      onUpdated(); // 🔁 reload latest hero
    } catch (err) {
      alert("Update failed");
    } finally {
      setLoading(false);
      setShowPreview(false);
    }
  };

  return (
    <div className="bg-white p-6 rounded-xl shadow space-y-4">
      <h3 className="text-xl font-semibold">
        Hero Banner {sequence}
      </h3>

      {/* EXISTING IMAGE */}
      {preview && (
        <div className="relative">
          <img
            src={preview}
            className="w-full h-40 object-cover rounded"
            alt=""
          />
          <button
            onClick={() => setShowPreview(true)}
            className="absolute top-2 right-2 bg-black text-white text-xs px-3 py-1 rounded"
          >
            Preview
          </button>
        </div>
      )}

      <input type="file" onChange={handleImageChange} />

      <input
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        placeholder="Hero Title"
        className="w-full border p-2 rounded"
      />

      <input
        value={subtitle}
        onChange={(e) => setSubtitle(e.target.value)}
        placeholder="Hero Subtitle"
        className="w-full border p-2 rounded"
      />

      <button
        onClick={handleSubmit}
        disabled={loading}
        className="w-full bg-black text-white py-2 rounded"
      >
        {loading ? "Updating..." : "Update Hero"}
      </button>

      {/* MODAL */}
      {showPreview && (
        <div className="fixed inset-0 bg-black/70 z-50 flex items-center justify-center">
          <div
            className="bg-white w-full max-w-4xl h-[400px] flex flex-col justify-center items-center text-white"
            style={{
              backgroundImage: `url(${preview})`,
              backgroundSize: "cover"
            }}
          >
            <h1 className="text-4xl font-bold">{title}</h1>
            <p className="text-lg">{subtitle}</p>
            <button
              onClick={() => setShowPreview(false)}
              className="absolute top-4 right-4 bg-black px-3 py-1 rounded"
            >
              ✕
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default HeroUploadCard;