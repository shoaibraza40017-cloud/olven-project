import React, { useRef, useState, useEffect } from "react";
import {
  FaPlay,
  FaVolumeUp,
  FaChevronRight,
  FaTimes,
  FaStar,
} from "react-icons/fa";

import video11d from "../assets/video/dudedicevideo.mp4";
import video111 from "../assets/video/video111.mp4";
import video112 from "../assets/video/video112.mp4";
import video113 from "../assets/video/video113.mp4";
import video114 from "../assets/video/video5.mp4";

const videos = [
  {
    id: 1,
    video: video11d,
    title: "Bonkers Man",
    description: "Unleash your wild side",
    outfit: "Urban Streetwear Collection",
    // review: '⭐ 4.8 • "Absolutely love this! Best quality ever"',
  },
  {
    id: 2,
    video: video111,
    title: "Bonkers Corner",
    description: "Streetwear essentials",
    outfit: "Premium Cotton Hoodies",
    // review: '⭐ 4.9 • "Super comfortable and stylish!"',
  },
  {
    id: 3,
    video: video112,
    title: "Bonkers Man",
    description: "Bold and fearless",
    outfit: "Graphic Tee Collection",
    // review: '⭐ 4.7 • "Perfect fit, great material"',
  },
  {
    id: 4,
    video: video113,
    title: "Bonkers Corner",
    description: "Everyday luxury",
    outfit: "Cargo Pants Series",
    // review: '⭐ 5.0 • "My new favorite piece!"',
  },
  {
    id: 5,
    video: video114,
    title: "Bonkers Man",
    description: "Statement pieces",
    outfit: "Denim Jacket Line",
    // review: '⭐ 4.6 • "Worth every penny!"',
  },
];

export default function VideoUI() {
  const [activeVideo, setActiveVideo] = useState(null);
  const scrollRef = useRef(null);

  // 🔥 AUTO SMOOTH INFINITE SCROLL
useEffect(() => {
  const container = scrollRef.current;
  let frame;

  let speed = 1.8; // 🔥 faster (perfect range: 1 → 1.8)

  const autoScroll = () => {
    if (container) {
      container.scrollLeft += speed;

      // smooth infinite loop
      if (container.scrollLeft >= container.scrollWidth / 2) {
        container.scrollLeft = 0;
      }
    }

    frame = requestAnimationFrame(autoScroll);
  };

  autoScroll();

  return () => cancelAnimationFrame(frame);
}, []);

  return (
    <div className="py-6 px-3 sm:px-4">
      <div className="max-w-7xl mx-auto">
        {/* HEADER */}
        <h2 className="text-center text-xl sm:text-3xl font-bold mb-2">
          Explore Our Customers Review
        </h2>

        <p className="text-center text-gray-500 text-xs sm:text-base mb-5">
          We've got every kind a knit you're searching for
        </p>

        {/* SLIDER */}
        <div className="relative">
          {/* LEFT BUTTON */}
          <button
            onClick={() => (scrollRef.current.scrollLeft -= 300)}
            className="hidden md:flex absolute left-0 top-1/2 -translate-y-1/2 z-20 bg-white p-2 rounded-full shadow"
          >
            <FaChevronRight className="rotate-180" />
          </button>

          {/* RIGHT BUTTON */}
          <button
            onClick={() => (scrollRef.current.scrollLeft += 300)}
            className="hidden md:flex absolute right-0 top-1/2 -translate-y-1/2 z-20 bg-white p-2 rounded-full shadow"
          >
            <FaChevronRight />
          </button>

          {/* SCROLL AREA */}
          <div
            ref={scrollRef}
            className="flex gap-3 sm:gap-5 overflow-x-auto no-scrollbar px-1"
            style={{ scrollBehavior: "smooth" }}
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
  const [hovered, setHovered] = useState(false);

  const handleHover = () => {
    setHovered(true);
    videoRef.current?.play();
    videoRef.current.muted = false;
  };

  const handleLeave = () => {
    setHovered(false);
    videoRef.current.pause();
    videoRef.current.currentTime = 0;
    videoRef.current.muted = true;
  };

  return (
    <div
      onMouseEnter={handleHover}
      onMouseLeave={handleLeave}
      onClick={() => onClick(item.video)}
      className="
        relative flex-shrink-0
        min-w-[240px] w-[240px] h-[360px]

        sm:min-w-[280px] sm:w-[280px] sm:h-[420px]

        md:min-w-[320px] md:w-[320px] md:h-[480px]

        rounded-2xl overflow-hidden cursor-pointer
        shadow-md hover:shadow-xl transition
      "
    >
      {/* VIDEO */}
      <video
        ref={videoRef}
        src={item.video}
        muted
        loop
        playsInline
        className="w-full h-full object-cover"
      />

      {/* OVERLAY */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />

      {/* PLAY ICON */}
      {!hovered && (
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="bg-white p-3 rounded-full">
            <FaPlay />
          </div>
        </div>
      )}

      {/* SOUND ICON */}
      {hovered && (
        <div className="absolute top-3 right-3 bg-black/60 p-2 rounded-full text-white">
          <FaVolumeUp />
        </div>
      )}

      {/* REVIEW */}
      {!hovered && (
        <div className="absolute bottom-0 p-3 text-white">
          <div className="flex gap-1 mb-1">
            {/* {[...Array(5)].map((_, i) => (
              <FaStar key={i} className="text-yellow-400 text-[10px]" />
            ))} */}
          </div>

          {/* <p className="text-xs sm:text-sm line-clamp-2">
            {item.review.split("•")[1]?.trim()}
          </p> */}

          <p className="text-[10px] sm:text-xs text-gray-300 mt-1">
            {item.outfit}
          </p>
        </div>
      )}

      {/* HOVER INFO */}
      {hovered && (
        <div className="absolute bottom-0 p-3 text-white">
          <h3 className="font-bold text-sm sm:text-base truncate">
            {item.title}
          </h3>
          <p className="text-xs sm:text-sm line-clamp-2">
            {item.description}
          </p>
        </div>
      )}
    </div>
  );
}