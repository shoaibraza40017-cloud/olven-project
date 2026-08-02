import React, { useEffect, useState } from "react";
import axios from "axios";

const API = import.meta.env.VITE_BACKEND_URL;

export default function MediaUpload() {
  const [file, setFile] = useState(null);
  const [media, setMedia] = useState([]);
  const [loading, setLoading] = useState(false);
  const [updatingId, setUpdatingId] = useState(null);
  const [title, setTitle] = useState("");

  /* ================= FETCH ================= */
  const fetchMedia = async () => {
    try {
      const res = await axios.get(`${API}/api/media`);
      setMedia(res.data.data || res.data);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchMedia();
  }, []);

  /* ================= UPLOAD ================= */
  const handleUpload = async () => {
    if (!file) return alert("Select file");

    const formData = new FormData();
    formData.append("file", file);
    formData.append("title", title); 

    try {
      setLoading(true);
      await axios.post(`${API}/api/media/upload`, formData);
      setFile(null);
      fetchMedia();
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  /* ================= DELETE ================= */
  const handleDelete = async (id) => {
    try {
      await axios.delete(`${API}/api/media/${id}`);
      fetchMedia();
    } catch (err) {
      console.error(err);
    }
  };

  /* ================= UPDATE ================= */
  const handleUpdate = async (id) => {
    if (!file) return alert("Select new file");

    const formData = new FormData();
    formData.append("file", file);

    try {
      setUpdatingId(id);
      await axios.put(`${API}/api/media/${id}`, formData);
      setFile(null);
      fetchMedia();
    } catch (err) {
      console.error(err);
    } finally {
      setUpdatingId(null);
    }
  };

  return (
    <div className="p-4 md:p-8 bg-gray-50 min-h-screen">
      {/* ================= UPLOAD BOX ================= */}
      <div className="bg-white rounded-2xl shadow-lg p-5 mb-8">
        <h2 className="text-lg md:text-xl font-bold mb-4">
          Upload Image / Video
        </h2>

        <div className="flex flex-col md:flex-row gap-3 items-center">
          <input
            type="file"
            onChange={(e) => setFile(e.target.files[0])}
            className="w-full border rounded-lg p-2"
          />

            <input
                type="text"
                placeholder="Enter label (New Drop / Summer)"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="w-full border rounded-lg p-2 mb-3"
            />

          <button
            onClick={handleUpload}
            className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg w-full md:w-auto"
          >
            {loading ? "Uploading..." : "Upload"}
          </button>
        </div>

        {/* Preview before upload */}
        {file && (
          <div className="mt-4">
            <p className="text-sm mb-2">Preview:</p>

            {file.type.startsWith("video") ? (
              <video
                src={URL.createObjectURL(file)}
                controls
                className="w-full max-h-60 rounded-lg"
              />
            ) : (
              <img
                src={URL.createObjectURL(file)}
                alt="preview"
                className="w-full max-h-60 object-cover rounded-lg"
              />
            )}
          </div>
        )}
      </div>

      {/* ================= MEDIA GRID ================= */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {media.map((item) => (
          <div
            key={item._id}
            className="bg-white rounded-2xl shadow-md overflow-hidden hover:shadow-xl transition"
          >
            {/* MEDIA */}
            <div className="h-48 bg-gray-100">
              {item.type === "video" ? (
                <video
                  src={item.url}
                  controls
                  className="w-full h-full object-cover"
                />
              ) : (
                <img
                  src={item.url}
                  alt=""
                  className="w-full h-full object-cover"
                />
              )}
            </div>

            {/* ACTIONS */}
            <div className="p-3 flex flex-col gap-2">
              <button
                onClick={() => handleDelete(item._id)}
                className="bg-red-500 hover:bg-red-600 text-white py-1 rounded-lg text-sm"
              >
                Delete
              </button>

              <button
                onClick={() => handleUpdate(item._id)}
                className="bg-green-500 hover:bg-green-600 text-white py-1 rounded-lg text-sm"
              >
                {updatingId === item._id ? "Updating..." : "Update"}
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}