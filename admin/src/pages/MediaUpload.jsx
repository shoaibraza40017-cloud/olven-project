import React, { useEffect, useState } from "react";
import axios from "axios";
import { Loader2, AlertTriangle } from "lucide-react";

const API = import.meta.env.VITE_BACKEND_URL;

export default function MediaUpload({ token }) {
  const [file, setFile] = useState(null);
  const [vibeFiles, setVibeFiles] = useState(Array(6).fill(null));
  const [collectionFiles, setCollectionFiles] = useState(Array(6).fill(null));
  const [media, setMedia] = useState([]);
  const [loading, setLoading] = useState(false);
  const [updatingId, setUpdatingId] = useState(null);
  const [title, setTitle] = useState("");
  const [section, setSection] = useState("latest");
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [operation, setOperation] = useState("");

  const authConfig = { headers: { token } };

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
    formData.append("section", section);

    try {
      setLoading(true);
      setOperation("upload");
      await axios.post(`${API}/api/media/upload`, formData, authConfig);
      setTitle("");
      setFile(null);
      fetchMedia();
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
      setOperation("");
    }
  };

  const handleVibeUpload = async () => {
    const filesToUpload = vibeFiles.filter(Boolean);
    if (!filesToUpload.length) return alert("Select at least one image");

    try {
      setLoading(true);
      setOperation("vibe-upload");
      await Promise.all(filesToUpload.map((vibeFile, index) => {
        const formData = new FormData();
        formData.append("file", vibeFile);
        formData.append("title", `Vibe ${index + 1}`);
        formData.append("section", "vibe");
        return axios.post(`${API}/api/media/upload`, formData, authConfig);
      }));
      setVibeFiles(Array(6).fill(null));
      fetchMedia();
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
      setOperation("");
    }
  };

  const handleCollectionUpload = async () => {
    const filesToUpload = collectionFiles.filter(Boolean);
    if (filesToUpload.length !== 6) return alert("Select all 6 collection images");

    try {
      setLoading(true);
      setOperation("collection-upload");
      await Promise.all(filesToUpload.map((collectionFile, index) => {
        const formData = new FormData();
        formData.append("file", collectionFile);
        formData.append("title", [
          "Summer Collection",
          "Essentials Collection",
          "Hoodies Collection",
          "Graphic Collection",
          "Cargo Collection",
          "Oversized Collection",
        ][index]);
        formData.append("section", "collections");
        return axios.post(`${API}/api/media/upload`, formData, authConfig);
      }));
      setCollectionFiles(Array(6).fill(null));
      fetchMedia();
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
      setOperation("");
    }
  };

  /* ================= DELETE ================= */
  const handleDelete = async () => {
    if (!deleteTarget) return;
    try {
      setOperation(`delete-${deleteTarget}`);
      await axios.delete(`${API}/api/media/${deleteTarget}`, authConfig);
      fetchMedia();
    } catch (err) {
      console.error(err);
    } finally {
      setOperation("");
      setDeleteTarget(null);
    }
  };

  /* ================= UPDATE ================= */
  const handleUpdate = async (id) => {
    if (!file) return alert("Select new file");

    const formData = new FormData();
    formData.append("file", file);
    formData.append("section", section);

    try {
      setUpdatingId(id);
      setOperation(`update-${id}`);
      await axios.put(`${API}/api/media/${id}`, formData, authConfig);
      setFile(null);
      fetchMedia();
    } catch (err) {
      console.error(err);
    } finally {
      setUpdatingId(null);
      setOperation("");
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

          <select
            value={section}
            onChange={(e) => setSection(e.target.value)}
            className="w-full md:w-56 border rounded-lg p-2"
          >
            <option value="latest">Official Collab</option>
            <option value="collections">Explore Our Collections</option>
            <option value="vibe">Find Your Vibe</option>
          </select>

            <input
                type="text"
                placeholder="Enter label (New Drop / Summer)"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="w-full border rounded-lg p-2 mb-3"
            />

          <button
            onClick={handleUpload}
            disabled={loading}
            className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg w-full md:w-auto"
          >
            <span className="flex items-center justify-center gap-2">
              {operation === "upload" && <Loader2 size={15} className="animate-spin" />}
              {loading ? "Uploading..." : "Upload"}
            </span>
          </button>
        </div>

        {section === "vibe" && (
          <div className="mt-5 border-t pt-5">
            <p className="font-semibold mb-3">Find Your Vibe images (6 slots)</p>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {vibeFiles.map((vibeFile, index) => (
                <input
                  key={index}
                  type="file"
                  accept="image/*"
                  onChange={(e) => setVibeFiles((current) => current.map((item, itemIndex) => itemIndex === index ? e.target.files[0] : item))}
                  className="w-full border rounded-lg p-2"
                />
              ))}
            </div>
            <button
              onClick={handleVibeUpload}
              disabled={loading}
              className="mt-4 bg-black text-white px-6 py-2 rounded-lg"
            >
              <span className="flex items-center justify-center gap-2">
                {operation === "vibe-upload" && <Loader2 size={15} className="animate-spin" />}
                {loading ? "Uploading..." : "Upload 6 Vibe Images"}
              </span>
            </button>
          </div>
        )}

        {section === "collections" && (
          <div className="mt-5 border-t pt-5">
            <p className="font-semibold mb-3">Explore Our Collections images (6 slots)</p>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {collectionFiles.map((collectionFile, index) => (
                <input
                  key={index}
                  type="file"
                  accept="image/*"
                  onChange={(e) => setCollectionFiles((current) => current.map((item, itemIndex) => itemIndex === index ? e.target.files[0] : item))}
                  className="w-full border rounded-lg p-2"
                />
              ))}
            </div>
            <button
              onClick={handleCollectionUpload}
              disabled={loading}
              className="mt-4 bg-black text-white px-6 py-2 rounded-lg"
            >
              <span className="flex items-center justify-center gap-2">
                {operation === "collection-upload" && <Loader2 size={15} className="animate-spin" />}
                {loading ? "Uploading..." : "Upload 6 Collection Images"}
              </span>
            </button>
          </div>
        )}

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
        {media.filter((item) => (item.section || "latest") === section).map((item) => (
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
                  onClick={() => setDeleteTarget(item._id)}
                  disabled={Boolean(operation)}
                  className="bg-red-500 hover:bg-red-600 disabled:opacity-60 text-white py-1 rounded-lg text-sm flex items-center justify-center gap-2"
              >
                  {operation === `delete-${item._id}` && <Loader2 size={14} className="animate-spin" />}
                  Delete
              </button>

              <button
                onClick={() => handleUpdate(item._id)}
                disabled={Boolean(operation)}
                className="bg-green-500 hover:bg-green-600 disabled:opacity-60 text-white py-1 rounded-lg text-sm flex items-center justify-center gap-2"
              >
                {operation === `update-${item._id}` && <Loader2 size={14} className="animate-spin" />}
                {updatingId === item._id ? "Updating..." : "Update"}
              </button>
            </div>
          </div>
        ))}
      </div>

      {deleteTarget && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <div className="w-full max-w-sm rounded-2xl bg-white p-6 shadow-2xl">
            <div className="flex items-center gap-3 text-red-600">
              <AlertTriangle size={22} />
              <h3 className="text-lg font-bold text-gray-900">Delete media?</h3>
            </div>
            <p className="mt-3 text-sm text-gray-600">
              This image or video will be permanently removed. This action cannot be undone.
            </p>
            <div className="mt-6 flex justify-end gap-3">
              <button
                onClick={() => setDeleteTarget(null)}
                disabled={Boolean(operation)}
                className="rounded-lg border border-gray-300 px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50 disabled:opacity-60"
              >
                Cancel
              </button>
              <button
                onClick={handleDelete}
                disabled={Boolean(operation)}
                className="flex items-center gap-2 rounded-lg bg-red-600 px-4 py-2 text-sm font-medium text-white hover:bg-red-700 disabled:opacity-60"
              >
                {operation.startsWith("delete-") && <Loader2 size={14} className="animate-spin" />}
                Delete
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}