import React, { useRef, useState } from "react";
import { FaPlay, FaVolumeUp, FaChevronRight, FaTimes, FaStar, FaHeart, FaShare } from "react-icons/fa";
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
    tag: "🔥 NEW DROP",
    outfit: "Urban Streetwear Collection",
    review: "⭐ 4.8 • \"Absolutely love this! Best quality ever\"",
    reviewer: "@streetwear_fan",
    likes: "1.2K",
  },
  {
    id: 2,
    video: video111,
    title: "Bonkers Corner",
    description: "Streetwear essentials",
    tag: "⚡ LIMITED EDITION",
    outfit: "Premium Cotton Hoodies",
    review: "⭐ 4.9 • \"Super comfortable and stylish!\"",
    reviewer: "@fashion_guru",
    likes: "892",
  },
  {
    id: 3,
    video: video112,
    title: "Bonkers Man",
    description: "Bold and fearless",
    tag: "💎 EXCLUSIVE",
    outfit: "Graphic Tee Collection",
    review: "⭐ 4.7 • \"Perfect fit, great material\"",
    reviewer: "@urban_fit",
    likes: "2.1K",
  },
  {
    id: 4,
    video: video113,
    title: "Bonkers Corner",
    description: "Everyday luxury",
    tag: "🪄 BESTSELLER",
    outfit: "Cargo Pants Series",
    review: "⭐ 5.0 • \"My new favorite piece!\"",
    reviewer: "@street_style",
    likes: "3.4K",
  },
  {
    id: 5,
    video: video114,
    title: "Bonkers Man",
    description: "Statement pieces",
    tag: "🎯 TRENDING",
    outfit: "Denim Jacket Line",
    review: "⭐ 4.6 • \"Worth every penny!\"",
    reviewer: "@denim_lover",
    likes: "567",
  },
];

export default function VideoUI() {
  const [activeVideo, setActiveVideo] = useState(null);
  const scrollRef = useRef();

  const scrollRight = () => {
    if (scrollRef.current) {
      scrollRef.current.scrollLeft += 300;
    }
  };

  const scrollLeft = () => {
    if (scrollRef.current) {
      scrollRef.current.scrollLeft -= 300;
    }
  };

  return (
    <div className="p-4 dark:from-gray-900 dark:to-gray-800">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-center text-2xl sm:text-3xl font-bold mb-2 text-gray-900 dark:text-white">
          Explore Our Customers Review
        </h2>
        <p className="text-center text-gray-500 dark:text-gray-400 text-sm sm:text-base mb-6">
          We've got every kind a knit you're searching for
        </p>

        {/* SLIDER */}
        <div className="relative">
          {/* LEFT ARROW - Enabled */}
          <button
            onClick={scrollLeft}
            className="hidden md:flex absolute -left-4 top-1/2 -translate-y-1/2 z-20 bg-white dark:bg-gray-800 p-3 rounded-full shadow-lg hover:shadow-xl transition-all hover:scale-110"
            aria-label="Scroll left"
          >
            <FaChevronRight className="text-gray-700 dark:text-white rotate-180" />
          </button>

          {/* RIGHT ARROW - Enabled */}
          <button
            onClick={scrollRight}
            className="hidden md:flex absolute -right-4 top-1/2 -translate-y-1/2 z-20 bg-white dark:bg-gray-800 p-3 rounded-full shadow-lg hover:shadow-xl transition-all hover:scale-110"
            aria-label="Scroll right"
          >
            <FaChevronRight className="text-gray-700 dark:text-white" />
          </button>

          <div
            ref={scrollRef}
            className="flex gap-5 overflow-x-auto scroll-smooth"
            style={{ scrollbarWidth: "thin" }}
          >
            {videos.map((item) => (
              <VideoCard key={item.id} item={item} onClick={setActiveVideo} />
            ))}
          </div>
        </div>

        {/* MODAL */}
        {activeVideo && (
          <div className="fixed inset-0 bg-black/95 z-50 flex items-center justify-center p-4">
            <div className="relative w-full max-w-4xl">
              <button
                onClick={() => setActiveVideo(null)}
                className="absolute -top-12 right-0 text-white text-2xl hover:text-gray-300 transition-colors"
              >
                <FaTimes />
              </button>
              <video
                src={activeVideo}
                controls
                autoPlay
                className="w-full rounded-xl shadow-2xl"
              />
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

// ================= VIDEO CARD with Review & Top Icons =================
function VideoCard({ item, onClick }) {
  const videoRef = useRef(null);
  const [hovered, setHovered] = useState(false);
  const [liked, setLiked] = useState(false);

  const handleHover = () => {
    setHovered(true);
    if (videoRef.current) {
      videoRef.current.muted = false;
      videoRef.current.play();
    }
  };

  const handleLeave = () => {
    setHovered(false);
    if (videoRef.current) {
      videoRef.current.pause();
      videoRef.current.currentTime = 0;
      videoRef.current.muted = true;
    }
  };

  return (
    <div
      className="
        relative 
        min-w-[300px] sm:min-w-[320px] md:min-w-[340px]
        w-[300px] sm:w-[320px] md:w-[340px]
        h-[440px] sm:h-[480px] md:h-[520px]
        rounded-2xl 
        overflow-hidden 
        cursor-pointer 
        group
        shadow-lg hover:shadow-2xl
        transition-all duration-300
        bg-white dark:bg-gray-800
        flex-shrink-0
      "
      onMouseEnter={handleHover}
      onMouseLeave={handleLeave}
      onClick={() => onClick(item.video)}
    >
      {/* VIDEO AS THUMBNAIL */}
      <video
        ref={videoRef}
        src={item.video}
        muted
        loop
        playsInline
        preload="metadata"
        className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
      />

      {/* DARK OVERLAY - gradient for text readability */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />

      {/* ================= TOP ICONS SECTION ================= */}
      <div className="absolute top-3 left-3 right-3 flex justify-between items-center z-10">
        {/* Left side - Brand Icon */}
        <div className="bg-black/60 backdrop-blur-sm rounded-full p-2">
          <svg 
            xmlns="http://www.w3.org/2000/svg" 
            className="h-4 w-4 sm:h-5 sm:w-5 text-white" 
            viewBox="0 0 20 20" 
            fill="currentColor"
          >
            <path d="M2 6a2 2 0 012-2h6a2 2 0 012 2v8a2 2 0 01-2 2H4a2 2 0 01-2-2V6zM14.553 7.106A1 1 0 0014 8v4a1 1 0 00.553.894l2 1A1 1 0 0018 13V7a1 1 0 00-1.447-.894l-2 1z" />
          </svg>
        </div>

        {/* Right side - Action Icons */}
        {/* <div className="flex gap-2">
          <button 
            className="bg-black/60 backdrop-blur-sm rounded-full p-2 hover:bg-black/80 transition"
            onClick={(e) => {
              e.stopPropagation();
              setLiked(!liked);
            }}
          >
            <FaHeart className={`text-sm sm:text-base ${liked ? 'text-red-500' : 'text-white'}`} />
          </button>
          <button className="bg-black/60 backdrop-blur-sm rounded-full p-2 hover:bg-black/80 transition">
            <FaShare className="text-white text-sm sm:text-base" />
          </button>
        </div> */}
      </div>

      {/* ================= PLAY ICON (centered, only when not hovered) ================= */}
      {!hovered && (
        <div className="absolute inset-0 flex items-center justify-center z-10">
          <div className="bg-white/90 backdrop-blur-sm p-4 rounded-full shadow-lg transform transition-transform group-hover:scale-110">
            <FaPlay className="text-gray-800 text-xl sm:text-2xl" />
          </div>
        </div>
      )}

      {/* ================= SOUND ICON (Top Right, only on hover) ================= */}
      {hovered && (
        <div className="absolute top-16 right-3 bg-black/60 backdrop-blur-sm p-2 rounded-full text-white z-10">
          <FaVolumeUp className="text-xs sm:text-sm" />
        </div>
      )}

      {/* ================= TAG (Top Left below brand icon) ================= */}
      {/* <div className="absolute top-16 left-3 z-10">
        <p className="text-white text-xs sm:text-sm font-bold bg-black/60 backdrop-blur-sm px-3 py-1.5 rounded-full">
          {item.tag}
        </p>
      </div> */}

      {/* ================= REVIEW MESSAGE (Bottom Section - disappears on hover) ================= */}
      {!hovered && (
        <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/90 via-black/70 to-transparent p-4 z-10 transition-opacity duration-300">
          {/* Stars Row */}
          <div className="flex items-center gap-1 mb-2">
            {[...Array(5)].map((_, i) => (
              <FaStar key={i} className="text-yellow-400 text-xs sm:text-sm" />
            ))}
            <span className="text-white text-xs ml-2">{item.review.split('•')[0]}</span>
          </div>
          
          {/* Review Text */}
          <p className="text-white text-sm sm:text-base font-medium leading-tight mb-2">
            "{item.review.split('•')[1]?.trim() || item.review}"
          </p>
          
          {/* Reviewer Info */}
          {/* <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="w-6 h-6 sm:w-7 sm:h-7 bg-gradient-to-br from-purple-500 to-pink-500 rounded-full flex items-center justify-center">
                <span className="text-white text-xs font-bold">
                  {item.reviewer.charAt(1).toUpperCase()}
                </span>
              </div>
              <span className="text-gray-200 text-xs sm:text-sm">{item.reviewer}</span>
            </div>
            <div className="flex items-center gap-1">
              <FaHeart className="text-red-400 text-xs" />
              <span className="text-white text-xs">{item.likes}</span>
            </div>
          </div> */}

          {/* Outfit Name */}
          <p className="text-gray-300 text-xs mt-2 truncate">{item.outfit}</p>
        </div>
      )}

      {/* ================= HOVER OVERLAY (when video plays - review disappears) ================= */}
      {hovered && (
        <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-4 z-10">
          <h3 className="text-white text-base sm:text-lg font-bold">{item.title}</h3>
          <p className="text-gray-200 text-xs sm:text-sm mt-1">{item.description}</p>
        </div>
      )}

      {/* Mobile: always show minimal info when not hovered */}
      {!hovered && (
        <div className="absolute top-3 right-3 bg-black/50 backdrop-blur-sm px-2 py-1 rounded-full block sm:hidden z-10">
          <p className="text-white text-[10px] font-bold">{item.tag}</p>
        </div>
      )}
    </div>
  );
}