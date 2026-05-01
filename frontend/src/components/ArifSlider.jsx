import React, { useEffect, useRef, useState } from "react";
import HeroSlide from "./ArifSlide";

export default function HeroSlider({ banners }) {
  const ref = useRef(null);
  const [index, setIndex] = useState(0);
  const [touchStart, setTouchStart] = useState(null);
  const [touchEnd, setTouchEnd] = useState(null);
  const total = banners.length;

  // Minimum swipe distance
  const minSwipeDistance = 50;

  useEffect(() => {
    if (!total) return;

    const interval = setInterval(() => {
      const next = (index + 1) % total;
      if (ref.current) {
        ref.current.scrollTo({
          left: next * ref.current.clientWidth,
          behavior: "smooth",
        });
        setIndex(next);
      }
    }, 5000);

    return () => clearInterval(interval);
  }, [index, total]);

  const onTouchStart = (e) => {
    setTouchEnd(null);
    setTouchStart(e.targetTouches[0].clientX);
  };

  const onTouchMove = (e) => {
    setTouchEnd(e.targetTouches[0].clientX);
  };

  const onTouchEnd = () => {
    if (!touchStart || !touchEnd) return;
    
    const distance = touchStart - touchEnd;
    const isLeftSwipe = distance > minSwipeDistance;
    const isRightSwipe = distance < -minSwipeDistance;

    if (isLeftSwipe) {
      // Next slide
      const next = (index + 1) % total;
      ref.current.scrollTo({
        left: next * ref.current.clientWidth,
        behavior: "smooth",
      });
      setIndex(next);
    } else if (isRightSwipe) {
      // Previous slide
      const prev = (index - 1 + total) % total;
      ref.current.scrollTo({
        left: prev * ref.current.clientWidth,
        behavior: "smooth",
      });
      setIndex(prev);
    }
  };

  const goToSlide = (i) => {
    ref.current.scrollTo({
      left: i * ref.current.clientWidth,
      behavior: "smooth",
    });
    setIndex(i);
  };

  if (!total) return null;

  return (
    <section className="relative w-full overflow-hidden">
      
      {/* SLIDER - Mobile first heights */}
      <div
        ref={ref}
        onTouchStart={onTouchStart}
        onTouchMove={onTouchMove}
        onTouchEnd={onTouchEnd}
        className="flex overflow-x-auto snap-x snap-mandatory scrollbar-hide
        h-[40vh]           /* Mobile */
        xs:h-[45vh]        /* Extra small devices */
        sm:h-[50vh]        /* Small devices */
        md:h-[60vh]        /* Medium devices */
        lg:h-[70vh]        /* Large devices */
        xl:h-[80vh"        /* Extra large */
      >
        {banners.map((b, i) => (
          <HeroSlide key={b._id} {...b} isActive={i === index} />
        ))}
      </div>

      {/* NAVIGATION ARROWS - Hidden on mobile, visible on tablet and up */}
      <button
        onClick={() => {
          const prev = (index - 1 + total) % total;
          goToSlide(prev);
        }}
        aria-label="Previous slide"
        className="hidden sm:flex absolute left-2 sm:left-4 md:left-6 top-1/2 -translate-y-1/2 
        bg-black/30 hover:bg-black/50 
        text-white text-2xl sm:text-3xl 
        w-8 h-8 sm:w-10 sm:h-10 md:w-12 md:h-12
        items-center justify-center 
        rounded-full backdrop-blur-sm transition-all
        active:scale-95 hover:scale-110 z-10"
      >
        ‹
      </button>

      <button
        onClick={() => {
          const next = (index + 1) % total;
          goToSlide(next);
        }}
        aria-label="Next slide"
        className="hidden sm:flex absolute right-2 sm:right-4 md:right-6 top-1/2 -translate-y-1/2 
        bg-black/30 hover:bg-black/50 
        text-white text-2xl sm:text-3xl 
        w-8 h-8 sm:w-10 sm:h-10 md:w-12 md:h-12
        items-center justify-center 
        rounded-full backdrop-blur-sm transition-all
        active:scale-95 hover:scale-110 z-10"
      >
        ›
      </button>

      {/* DOTS - Always visible, responsive sizing */}
      <div className="absolute bottom-3 sm:bottom-4 md:bottom-6 left-1/2 -translate-x-1/2 
      flex gap-1.5 sm:gap-2 z-10 px-2 py-1 rounded-full bg-black/20 backdrop-blur-sm">
        {banners.map((_, i) => (
          <button
            key={i}
            onClick={() => goToSlide(i)}
            aria-label={`Go to slide ${i + 1}`}
            className={`h-1.5 sm:h-2 rounded-full transition-all cursor-pointer
              ${index === i 
                ? "bg-white w-4 sm:w-6 md:w-8" 
                : " w-1.5 sm:w-2 hover:bg-white/80"
              }`}
          />
        ))}
      </div>

      {/* Slide counter for mobile */}
      <div className="absolute top-3 right-3 sm:hidden bg-black/50 text-white text-xs px-2 py-1 rounded-full backdrop-blur-sm z-10">
        {index + 1} / {total}
      </div>

    </section>
  );
}