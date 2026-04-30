import React, { useEffect, useState } from "react";
import axios from "axios";
import { backendUrl } from "../App";

export default function AdminReview() {
  const [form, setForm] = useState({
    title: "",
    description: "",
    outfit: "",
  });

  const [video, setVideo] = useState(null);
  const [reviews, setReviews] = useState([]);

  // 🔥 DELETE MODAL STATE
  const [showModal, setShowModal] = useState(false);
  const [deleteId, setDeleteId] = useState(null);

  // 🔥 GET REVIEWS
  const fetchReviews = () => {
    axios
      .get(`${backendUrl}/api/reviews`)
      .then((res) => setReviews(res.data))
      .catch((err) => console.log(err));
  };

  useEffect(() => {
    fetchReviews();
  }, []);

  // 🔥 UPLOAD
  const handleSubmit = async (e) => {
    e.preventDefault();

    const data = new FormData();
    data.append("video", video);
    data.append("title", form.title);
    data.append("description", form.description);
    data.append("outfit", form.outfit);

   await axios.post(
  `${backendUrl}/api/reviews/upload`,
  data,
  {
    headers: {
      "Content-Type": "multipart/form-data",
    },
  }
);

    alert("Uploaded!");
    fetchReviews();
  };

  // 🔥 OPEN MODAL
  const openDeleteModal = (id) => {
    setDeleteId(id);
    setShowModal(true);
  };

  // 🔥 CONFIRM DELETE
  const confirmDelete = async () => {
    await axios.delete(`${backendUrl}/api/reviews/${deleteId}`);
    setShowModal(false);
    fetchReviews();
  };

  return (
    <div className="p-6">

      {/* 🔥 UPLOAD FORM */}
      <div className="max-w-md mb-10">
        <h2 className="text-xl font-bold mb-4">Upload Review</h2>

        <form onSubmit={handleSubmit} className="space-y-3">
          <input
            type="file"
            onChange={(e) => setVideo(e.target.files[0])}
            required
          />

          <input
            type="text"
            placeholder="Title"
            onChange={(e) =>
              setForm({ ...form, title: e.target.value })
            }
            className="w-full border p-2"
          />

          <input
            type="text"
            placeholder="Description"
            onChange={(e) =>
              setForm({ ...form, description: e.target.value })
            }
            className="w-full border p-2"
          />

          <input
            type="text"
            placeholder="Outfit"
            onChange={(e) =>
              setForm({ ...form, outfit: e.target.value })
            }
            className="w-full border p-2"
          />

          <button className="bg-black text-white px-4 py-2">
            Upload
          </button>
        </form>
      </div>

      {/* 🔥 VIDEO LIST */}
      <h2 className="text-xl font-bold mb-4">Uploaded Reviews</h2>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {reviews.map((item) => {
          const videoUrl = item.video;

          return (
            <div
              key={item._id}
              className="border rounded-xl overflow-hidden shadow"
            >
              <video
                src={videoUrl}
                muted
                loop
                autoPlay
                playsInline
                className="w-full h-48 object-cover"
              />

              <div className="p-3">
                <h3 className="font-semibold">{item.title}</h3>
                <p className="text-xs text-gray-500">
                  {item.description}
                </p>

                <button
                  onClick={() => openDeleteModal(item._id)}
                  className="mt-2 bg-red-500 text-white px-3 py-1 text-sm rounded"
                >
                  Delete
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {/* 🔥 DELETE MODAL */}
      {showModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-white rounded-xl p-6 w-[300px] text-center shadow-lg">
            
            <h2 className="text-lg font-semibold mb-2">
              Delete Review?
            </h2>

            <p className="text-sm text-gray-500 mb-4">
              Are you sure you want to delete this video?
            </p>

            <div className="flex justify-center gap-3">
              <button
                onClick={() => setShowModal(false)}
                className="px-4 py-1 border rounded"
              >
                Cancel
              </button>

              <button
                onClick={confirmDelete}
                className="px-4 py-1 bg-red-500 text-white rounded"
              >
                Delete
              </button>
            </div>

          </div>
        </div>
      )}
    </div>
  );
}