import React, { useRef, useState } from "react";
import { FaPlay, FaVolumeUp, FaChevronRight, FaTimes } from "react-icons/fa";
import video11d from "../assets/video/dudedicevideo.mp4"
import video111 from "../assets/video/video111.mp4"
import video112 from "../assets/video/video112.mp4"
import video113 from "../assets/video/video113.mp4"
import video114 from "../assets/video/video5.mp4"

const videos = [
  {
    id: 1,
    video: video11d,
  },
  {
    id: 2,
    video: video111,
  },
  {
    id: 3,
    video: video112,
  },
  {
    id: 4,
    video: video113,
  },
  {
    id: 5,
    video: video114,
  },
];

export default function VideoUI() {
  const [activeVideo, setActiveVideo] = useState(null);
  const scrollRef = useRef();

  const scrollRight = () => {
    scrollRef.current.scrollLeft += 300;
  };

  return (
    <div className="p-4">
      <h2 className="text-center text-xl font-semibold mb-4">
        Explore Our Collection
      </h2>

      {/* SLIDER */}
      <div className="relative">
        {/* RIGHT ARROW */}
        <button
          onClick={scrollRight}
          className="hidden md:flex absolute right-2 top-1/2 -translate-y-1/2 z-10 bg-white p-2 rounded-full shadow"
        >
          <FaChevronRight />
        </button>

        <div
          ref={scrollRef}
          className="flex gap-3 overflow-x-auto scroll-smooth"
        >
          {videos.map((item) => (
            <VideoCard key={item.id} item={item} onClick={setActiveVideo} />
          ))}
        </div>
      </div>

      {/* MODAL */}
      {activeVideo && (
        <div className="fixed inset-0 bg-black/80 z-50 flex items-center justify-center">
          <div className="relative w-[90%] md:w-[400px]">
            <video
              src={activeVideo}
              controls
              autoPlay
              className="w-full rounded-xl"
            />

            <button
              onClick={() => setActiveVideo(null)}
              className="absolute -top-3 -right-3 bg-white p-2 rounded-full"
            >
              <FaTimes />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

// ================= CARD =================

function VideoCard({ item, onClick }) {
  const videoRef = useRef(null);
  const [hovered, setHovered] = useState(false);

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
        min-w-[48%] sm:min-w-[45%] md:min-w-[250px]
        h-[320px]
        rounded-2xl 
        overflow-hidden 
        cursor-pointer 
        group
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
        className="w-full h-full object-cover"
      />

      {/* DARK OVERLAY */}
      <div className="absolute inset-0 bg-black/20 group-hover:bg-black/30 transition" />

      {/* PLAY ICON */}
      {!hovered && (
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="bg-white/80 p-3 rounded-full">
            <FaPlay />
          </div>
        </div>
      )}

      {/* SOUND ICON */}
      {hovered && (
        <div className="absolute top-3 right-3 bg-black/50 p-2 rounded-full text-white text-xs">
          <FaVolumeUp />
        </div>
      )}

      {/* TEXT */}
      <div className="absolute bottom-3 left-3 right-3 text-white text-sm font-medium">
        Stylish Outfit Collection 🔥
      </div>
    </div>
  );
}