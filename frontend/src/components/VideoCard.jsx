import React, { useRef, useEffect } from 'react';

// Import your videos
import video1 from '../assets/video/video1.mp4';
import video2 from '../assets/video/video2.mp4';
import video3 from '../assets/video/video3.mp4';

const AutoPlayVideoCard = ({ video }) => {
  const videoRef = useRef(null);

  useEffect(() => {
    const vid = videoRef.current;
    if (!vid) return;

    // autoplay force
    const playPromise = vid.play();
    if (playPromise !== undefined) {
      playPromise.catch((err) => {
        console.log("Autoplay blocked:", err);
      });
    }
  }, []);

  return (
    <div className="rounded-2xl overflow-hidden shadow-xl hover:shadow-2xl transition-all duration-300 hover:-translate-y-1">
      
      {/* FIXED HEIGHT */}
      <div className="h-[250px] md:h-[300px] lg:h-[350px] bg-black">
        <video
          ref={videoRef}
          src={video.videoUrl}
          poster={video.thumbnail}
          className="w-full h-full object-cover"
          autoPlay
          loop
          muted
          playsInline
          preload="auto"
        />
      </div>

    </div>
  );
};

const videoData = [
  {
    id: 1,
    videoUrl: video1,
    thumbnail: "https://images.unsplash.com/photo-1441984904996-e0b6ba687e04?w=800&auto=format",
  },
  {
    id: 2,
    videoUrl: video2,
    thumbnail: "https://images.unsplash.com/photo-1483985988355-763728e1935b?w=800&auto=format",
  },
  {
    id: 3,
    videoUrl: video3,
    thumbnail: "https://images.unsplash.com/photo-1445205170230-053b83016050?w=800&auto=format",
  },
];

const VideoCardSection = () => {
  return (
    <div className="w-full max-w-7xl mx-auto py-12 px-4">
      
      <div className="text-center mb-10">
        <h2 className="text-3xl font-bold text-gray-900 dark:text-white">
          Featured Videos
        </h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {videoData.map((video) => (
          <AutoPlayVideoCard key={video.id} video={video} />
        ))}
      </div>

    </div>
  );
};

export default VideoCardSection;