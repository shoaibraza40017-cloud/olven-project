import React, { useEffect, useRef, useState } from "react";
import HeroSlide from "./HeroSlide";

export default function HeroSlider({ banners }) {
  const ref = useRef(null);
  const [index, setIndex] = useState(0);
  const total = banners.length;

  useEffect(() => {
    if (!total) return;

    const interval = setInterval(() => {
      const next = (index + 1) % total;

      ref.current.scrollTo({
        left: next * ref.current.clientWidth,
        behavior: "smooth",
      });

      setIndex(next);
    }, 3000);

    return () => clearInterval(interval);
  }, [index, total]);

  if (!total) return null;

  return (
    <section className="relative w-full h-[70vh] md:h-[90vh] lg:h-screen overflow-hidden">
      
      {/* SLIDER */}
      <div
        ref={ref}
        className="flex w-full h-full overflow-x-auto snap-x snap-mandatory scrollbar-hide scroll-smooth"
      >
        {banners.map((b, index) => (
  <HeroSlide
    key={b._id}
    {...b}
    index={index}
  />
))}
      </div>

      {/* DOTS */}
      <div className="absolute bottom-4 md:bottom-8 left-1/2 -translate-x-1/2 flex gap-2 md:gap-3 z-10">
        {banners.map((_, i) => (
          <button
            key={i}
            onClick={() => {
              ref.current.scrollTo({
                left: i * ref.current.clientWidth,
                behavior: "smooth",
              });
              setIndex(i);
            }}
            className={`h-1.5 md:h-2 rounded-full transition-all duration-300 ${
              index === i 
                ? "bg-white w-6 md:w-8" 
                : "bg-white/40 w-2 md:w-2.5 hover:bg-white/60"
            }`}
          />
        ))}
      </div>

      {/* LEFT ARROW - Desktop only */}
      <button
        onClick={() => {
          const prev = (index - 1 + total) % total;
          ref.current.scrollTo({
            left: prev * ref.current.clientWidth,
            behavior: "smooth",
          });
          setIndex(prev);
        }}
        className="hidden lg:flex absolute left-4 md:left-6 top-1/2 -translate-y-1/2 bg-black/30 hover:bg-black/50 text-white rounded-full p-2 md:p-3 transition-all z-20 backdrop-blur-sm"
      >
        <svg className="w-5 h-5 md:w-6 md:h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
        </svg>
      </button>

      {/* RIGHT ARROW - Desktop only */}
      <button
        onClick={() => {
          const next = (index + 1) % total;
          ref.current.scrollTo({
            left: next * ref.current.clientWidth,
            behavior: "smooth",
          });
          setIndex(next);
        }}
        className="hidden lg:flex absolute right-4 md:right-6 top-1/2 -translate-y-1/2 bg-black/30 hover:bg-black/50 text-white rounded-full p-2 md:p-3 transition-all z-20 backdrop-blur-sm"
      >
        <svg className="w-5 h-5 md:w-6 md:h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
        </svg>
      </button>
    </section>
  );
}
