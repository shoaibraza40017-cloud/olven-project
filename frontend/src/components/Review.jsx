import React, { useRef, useState, useEffect, useContext } from "react";
import { FaTimes, FaPlay } from "react-icons/fa";
import axios from "axios";
import { ShopContext } from "../context/ShopContext";

export default function VideoUI() {
  const { backendUrl } = useContext(ShopContext);

  const [activeVideo, setActiveVideo] = useState(null);
  const [videos, setVideos] = useState([]);

  // FETCH VIDEOS
  useEffect(() => {
    axios
      .get(`${backendUrl}/api/reviews`)
      .then((res) => setVideos(res.data))
      .catch((err) => console.log(err));
  }, [backendUrl]);

  return (
    <div className="py-8 px-4 sm:px-6 lg:px-8 bg-neutral-50">
      <div className="max-w-[1500px] mx-auto">
        <div className="text-center mb-8">
          <p className="text-xs tracking-[0.3em] font-semibold text-neutral-800 mb-2">
            REAL PEOPLE, REAL FITS
          </p>
          <h2 className="text-3xl sm:text-4xl font-black tracking-tight text-neutral-900">
            CUSTOMER REVIEWS
          </h2>
        </div>

        {/* Continuous right-to-left auto scroll - same technique as FindYourVibe */}
        <style>{`
          @keyframes video-scroll-left {
            from { transform: translateX(0); }
            to { transform: translateX(-50%); }
          }
          .video-marquee-track {
            animation: video-scroll-left 32s linear infinite;
            will-change: transform;
          }
          .video-marquee-wrap:hover .video-marquee-track {
            animation-play-state: paused;
          }
          @media (max-width: 640px) {
            .video-marquee-track {
              animation-duration: 20s;
            }
          }
        `}</style>

        <div className="video-marquee-wrap relative overflow-hidden">
          <div className="video-marquee-track flex gap-3 sm:gap-4 w-max">
            {videos.length === 0
              ? Array.from({ length: 6 }).map((_, i) => (
                  <div
                    key={i}
                    className="shrink-0 w-[180px] h-[280px] sm:w-[210px] sm:h-[300px] md:w-[250px] md:h-[360px] lg:w-[280px] lg:h-[400px] rounded-2xl bg-neutral-200 animate-pulse"
                  />
                ))
              : [...videos, ...videos].map((item, index) => (
                  <VideoCard key={index} item={item} onClick={setActiveVideo} />
                ))}
          </div>
        </div>

        {/* MODAL */}
        {activeVideo && (
          <div
            className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center p-4"
            onClick={() => setActiveVideo(null)}
          >
            <div
              className="relative w-full max-w-3xl"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                onClick={() => setActiveVideo(null)}
                aria-label="Close video"
                className="absolute -top-10 right-0 sm:-right-2 text-white text-xl w-9 h-9 flex items-center justify-center rounded-full hover:bg-white/10 transition-colors"
              >
                <FaTimes />
              </button>

              <video
                src={activeVideo}
                controls
                autoPlay
                playsInline
                className="w-full max-h-[80vh] rounded-2xl bg-black"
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

  // PLAY ONLY WHEN VISIBLE (BIGGEST PERF FIX)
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
      { threshold: 0.6 }
    );

    observer.observe(video);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      onClick={() => onClick(videoUrl)}
      className="
        group relative shrink-0 cursor-pointer overflow-hidden rounded-2xl
        w-[210px] h-[330px]
        sm:w-[240px] sm:h-[350px]
        md:w-[280px] md:h-[410px]
        lg:w-[310px] lg:h-[450px]
      "
      style={{ transform: "translateZ(0)", backfaceVisibility: "hidden" }}
    >
      <video
        ref={videoRef}
        src={videoUrl}
        muted
        loop
        playsInline
        preload="metadata"
        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105 will-change-transform"
      />

      {/* gradient overlay so play icon / badges stay readable */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent pointer-events-none" />

      {/* play badge */}
      <div className="absolute bottom-3 left-3 w-9 h-9 rounded-full bg-white/90 flex items-center justify-center shadow-sm">
        <FaPlay className="text-neutral-900 text-xs translate-x-[1px]" />
      </div>
    </div>
  );
}