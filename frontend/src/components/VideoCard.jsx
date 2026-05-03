import React, { useEffect, useState } from "react";
import axios from "axios";

const API = import.meta.env.VITE_BACKEND_URL;

const LatestCollection = () => {
  const [media, setMedia] = useState([]);
  const [activeImage, setActiveImage] = useState(null);

  /* ================= FETCH MEDIA ================= */
  const fetchMedia = async () => {
    try {
      const res = await axios.get(`${API}/api/media`);
      setMedia(res.data.data || []);
    } catch (err) {
      console.error("Fetch error:", err);
    }
  };

  useEffect(() => {
    fetchMedia();
  }, []);

  return (
    <div className="w-full max-w-8xl mx-auto py-6 px-3 sm:px-6">

      {/* ================= HEADING ================= */}
      <div className="text-center mb-5 sm:mb-10">
        <h2 className="text-xl sm:text-3xl font-bold text-gray-900">
          Latest Collection
        </h2>
      </div>

      {/* ================= SCROLL CARDS ================= */}
      <div className="flex gap-2 sm:gap-2 overflow-x-auto pb-2 scrollbar-hide">

        {media.map((item) => (
          <div
            key={item._id}
            onClick={() => setActiveImage(item.url)}
            className="
              min-w-[48%] 
              sm:min-w-[30%] 
              md:min-w-[20%]
              bg-white 
              shadow-md hover:shadow-xl 
              transition duration-300 
              cursor-pointer 
              group p-2
            "
          >
            {/* IMAGE CONTAINER */}
            <div className="
              h-44 sm:h-56 md:h-60 
              flex items-center justify-center 
              bg-gray-100 
              overflow-hidden
            ">
              <img
                src={item.url}
                alt="product"
                className="
                  max-h-full 
                  max-w-full 
                  object-contain 
                  transition duration-300 
                  group-hover:scale-105
                "
              />
            </div>

            {/* LABEL */}
            <div className="pt-2 text-center">
              <p className="text-xs sm:text-sm font-medium text-gray-700">
                {item.title || "New Drop"}
              </p>
            </div>
          </div>
        ))}
      </div>

      {/* ================= FULLSCREEN VIEW ================= */}
      {activeImage && (
        <div
          onClick={() => setActiveImage(null)}
          className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center"
        >
          <img
            src={activeImage}
            alt="preview"
            className="max-h-full max-w-full object-contain"
          />
        </div>
      )}
    </div>
  );
};

export default LatestCollection;