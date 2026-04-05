import React, { useRef, useEffect } from "react";

// Videos
import video1 from "../assets/video/dudedicevideo.mp4";
import video2 from "../assets/video/video2.mp4";

/* ================= VIDEO CARD ================= */
const AutoPlayVideoCard = ({ video }) => {
  const videoRef = useRef(null);

  useEffect(() => {
    const vid = videoRef.current;
    if (!vid) return;

    vid.muted = true; // mobile autoplay fix

    const playPromise = vid.play();
    if (playPromise !== undefined) {
      playPromise.catch(() => {});
    }
  }, []);

  return (
    <div className="group rounded-xl sm:rounded-2xl overflow-hidden shadow-md sm:shadow-xl hover:shadow-2xl transition-all duration-300">

      {/* SAME HEIGHT FOR ALL DEVICES */}
      <div className="w-full aspect-[4/5] sm:aspect-[3/4] bg-black">
        <video
          ref={videoRef}
          src={video.videoUrl}
          poster={video.thumbnail}
          className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
          autoPlay
          loop
          muted
          playsInline
          preload="metadata"
        />
      </div>

    </div>
  );
};

/* ================= DATA ================= */
const videoData = [
  {
    id: 1,
    videoUrl: video1,
    thumbnail:
      "https://images.unsplash.com/photo-1441984904996-e0b6ba687e04?w=800&auto=format",
  },
  {
    id: 2,
    videoUrl: video2,
    thumbnail:
      "https://images.unsplash.com/photo-1483985988355-763728e1935b?w=800&auto=format",
  },
];

/* ================= SECTION ================= */
const VideoCardSection = () => {
  return (
    <div className="w-full max-w-7xl mx-auto py-10 sm:py-14 px-3 sm:px-6">

      {/* HEADING */}
      <div className="text-center mb-6 sm:mb-10">
        <h2 className="text-xl sm:text-3xl font-bold text-gray-900 dark:text-white">
          Featured Videos
        </h2>
      </div>

      {/* RESPONSIVE GRID */}
      <div className="grid grid-cols-2 gap-3 sm:gap-6 md:gap-8">

        {videoData.map((video) => (
          <AutoPlayVideoCard key={video.id} video={video} />
        ))}

      </div>
    </div>
  );
};

export default VideoCardSection;