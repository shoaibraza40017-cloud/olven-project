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
    }, 3000); // ✅ 3 seconds

    return () => clearInterval(interval);
  }, [index, total]);

  if (!total) return null;

  return (
    <section className="relative w-full h-[70vh] overflow-hidden md:pt-[70px]">

      {/* SLIDER */}
      <div
        ref={ref}
        className="flex w-full h-full overflow-x-auto snap-x snap-mandatory scrollbar-hide scroll-smooth"
      >
        {banners.map((b) => (
          <HeroSlide key={b._id} {...b} />
        ))}
      </div>

      {/* DOTS */}
      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2 z-10">
        {banners.map((_, i) => (
          <div
            key={i}
            className={`h-2 rounded-full transition-all duration-300 ${
              index === i ? "bg-white w-6" : "bg-white/50 w-2"
            }`}
          />
        ))}
      </div>
    </section>
  );
}