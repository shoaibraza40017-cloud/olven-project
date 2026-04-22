import React, { useRef, useState, useEffect, useContext } from "react";
import { FaChevronRight, FaTimes } from "react-icons/fa";
import axios from "axios";
import { ShopContext } from "../context/ShopContext";

export default function VideoUI() {
  const { backendUrl } = useContext(ShopContext);

  const [activeVideo, setActiveVideo] = useState(null);
  const [videos, setVideos] = useState([]);
  const scrollRef = useRef(null);

  // 🔥 FETCH VIDEOS
  useEffect(() => {
    axios
      .get(`${backendUrl}/api/reviews`)
      .then((res) => setVideos(res.data))
      .catch((err) => console.log(err));
  }, [backendUrl]);

  // 🔥 ULTRA SMOOTH AUTO SCROLL (LOW CPU)
  useEffect(() => {
    const container = scrollRef.current;
    if (!container) return;

    let frame;
    let lastTime = 0;
    const speed = 0.06; // 🔥 LOWER = SMOOTHER

    const autoScroll = (time) => {
      if (!container) return;

      if (!lastTime) lastTime = time;
      const delta = time - lastTime;
      lastTime = time;

      container.scrollLeft += speed * delta;

      // 🔥 seamless loop
      if (container.scrollLeft >= container.scrollWidth / 2) {
        container.scrollLeft -= container.scrollWidth / 2;
      }

      frame = requestAnimationFrame(autoScroll);
    };

    frame = requestAnimationFrame(autoScroll);

    return () => cancelAnimationFrame(frame);
  }, [videos]);

  // 🔥 ARROW SCROLL
  const scroll = (dir) => {
    const container = scrollRef.current;

    container.scrollBy({
      left: dir === "left" ? -300 : 300,
      behavior: "smooth",
    });
  };

  return (
    <div className="py-6 px-3 sm:px-4">
      <div className="max-w-7xl mx-auto">

        <h2 className="text-center text-xl sm:text-3xl font-bold mb-4">
          Explore Our Customers Review
        </h2>

        <div className="relative">

          {/* LEFT */}
          <button
            onClick={() => scroll("left")}
            className="hidden md:flex absolute left-0 top-1/2 -translate-y-1/2 z-20 bg-white p-2 rounded-full shadow"
          >
            <FaChevronRight className="rotate-180" />
          </button>

          {/* RIGHT */}
          <button
            onClick={() => scroll("right")}
            className="hidden md:flex absolute right-0 top-1/2 -translate-y-1/2 z-20 bg-white p-2 rounded-full shadow"
          >
            <FaChevronRight />
          </button>

          {/* SCROLL */}
          <div
            ref={scrollRef}
            className="flex gap-5 overflow-x-auto no-scrollbar px-1"
          >
            {[...videos, ...videos].map((item, index) => (
              <VideoCard
                key={index}
                item={item}
                onClick={setActiveVideo}
              />
            ))}
          </div>
        </div>

        {/* MODAL */}
        {activeVideo && (
          <div className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center p-4">
            <div className="relative w-full max-w-3xl">

              <button
                onClick={() => setActiveVideo(null)}
                className="absolute -top-10 right-0 text-white text-xl"
              >
                <FaTimes />
              </button>

              <video
                src={activeVideo}
                controls
                autoPlay
                playsInline
                className="w-full rounded-xl"
              />
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

// ================= CARD =================
function VideoCard({ item, onClick }) {
  const videoRef = useRef(null);

  const videoUrl = item.video;

  // 🔥 PLAY ONLY WHEN VISIBLE (BIGGEST FIX)
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          video.play().catch(() => {});
        } else {
          video.pause();
        }
      },
      { threshold: 0.7 }
    );

    observer.observe(video);

    return () => observer.disconnect();
  }, []);

  return (
    <div
      className="
        relative flex-shrink-0
        w-[220px] h-[320px]
        sm:w-[260px] sm:h-[380px]
        md:w-[300px] md:h-[440px]
        rounded-2xl overflow-hidden cursor-pointer
      "
      onClick={() => onClick(videoUrl)}
    >
      <video
        ref={videoRef}
        src={videoUrl}
        muted
        loop
        playsInline
        preload="metadata"
        className="w-full h-full object-cover will-change-transform"
      />

      <div className="absolute bottom-3 left-3 bg-white/80 p-2 rounded-full">
        📦
      </div>
    </div>
  );
}