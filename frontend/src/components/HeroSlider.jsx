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
    }, 4000);

    return () => clearInterval(interval);
  }, [index, total]);

  if (!total) return null;

  return (
    <section className="relative w-full mt-16 overflow-hidden">
      
      {/* SLIDER */}
      <div
        ref={ref}
        className="flex overflow-x-auto snap-x snap-mandatory scrollbar-hide
        h-[65vh] sm:h-[75vh] md:h-[85vh]"
      >
        {banners.map((b) => (
          <HeroSlide key={b._id} {...b} />
        ))}
      </div>

      {/* LEFT ARROW */}
      <button
        onClick={() => {
          const prev = (index - 1 + total) % total;
          ref.current.scrollTo({
            left: prev * ref.current.clientWidth,
            behavior: "smooth",
          });
          setIndex(prev);
        }}
        className="absolute left-6 top-1/2 -translate-y-1/2 
        bg-black/40 hover:bg-black/60 
        text-white text-3xl w-12 h-12 
        flex items-center justify-center 
        rounded-full backdrop-blur-sm transition"
      >
        ‹
      </button>

      {/* RIGHT ARROW */}
      <button
        onClick={() => {
          const next = (index + 1) % total;
          ref.current.scrollTo({
            left: next * ref.current.clientWidth,
            behavior: "smooth",
          });
          setIndex(next);
        }}
        className="absolute right-6 top-1/2 -translate-y-1/2 
        bg-black/40 hover:bg-black/60 
        text-white text-3xl w-12 h-12 
        flex items-center justify-center 
        rounded-full backdrop-blur-sm transition"
      >
        ›
      </button>

      {/* DOTS */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-2">
        {banners.map((_, i) => (
          <div
            key={i}
            className={`h-2 w-2 rounded-full transition-all ${
              index === i ? "bg-white w-6" : "bg-white/50"
            }`}
          />
        ))}
      </div>

    </section>
  );
}