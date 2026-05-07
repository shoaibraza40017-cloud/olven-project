import React, { useEffect, useState } from "react";
import axios from "axios";

const API = import.meta.env.VITE_BACKEND_URL;

const LatestCollection = () => {
  const [media, setMedia] = useState([]);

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
    <div className="w-full py-6 overflow-hidden">

      {/* 🔥 HEADING */}
      <h2 className="text-center text-xl sm:text-3xl font-bold mb-6">
        OFFICIAL COLLAB
      </h2>

      {/* 🔥 MARQUEE */}
      <div className="overflow-hidden">
        <div className="flex w-max animate-marquee">

          {[...media, ...media].map((item, index) => (
            <div
              key={index}
              className="
                w-[260px] 
                sm:w-[280px] 
                md:w-[300px]
                h-[380px]
                mr-2
                relative
                flex-shrink-0
                overflow-hidden
                group
                cursor-pointer
              "
            >
              {/* IMAGE (FIXED) */}
              <img
                src={item.url}
                alt="collab"
                className="
                  w-full 
                  h-full 
                  object-cover 
                  object-top
                  transition duration-500 
                  group-hover:scale-110
                "
              />

              {/* OVERLAY */}
              <div className="absolute inset-0 bg-black/30 group-hover:bg-black/40 transition"></div>

              {/* TEXT */}
              <div className="absolute bottom-4 left-4 text-white">
                <h3 className="text-lg font-bold uppercase">
                  {item.title?.split(" ")[0] || "COLLAB"}
                </h3>
                <p className="text-orange-500 text-sm font-semibold">
                  {item.title?.split(" ")[1] || "DROP"}
                </p>
              </div>
            </div>
          ))}

        </div>
      </div>

      {/* 🔥 PERFECT ANIMATION */}
      <style>
  {`
    .animate-marquee {
      animation: marquee 15s linear infinite;
    }

    /* 🔥 HOVER PE STOP */
    .animate-marquee:hover {
      animation-play-state: paused;
    }

    @keyframes marquee {
      0% {
        transform: translateX(0);
      }
      100% {
        transform: translateX(-50%);
      }
    }
  `}
</style>
    </div>
  );
};

export default LatestCollection;