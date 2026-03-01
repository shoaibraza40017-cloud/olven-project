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
    <section className="relative mt-20">
      <div
        ref={ref}
        className="flex overflow-x-auto snap-x snap-mandatory scrollbar-hide h-[70vh]"
      >
        {banners.map((b) => (
          <HeroSlide key={b._id} {...b} />
        ))}
      </div>

      {/* ARROWS */}
      <button
        onClick={() => setIndex((index - 1 + total) % total)}
        className="absolute left-6 top-1/2 -translate-y-1/2 text-white text-4xl z-10"
      >
        ‹
      </button>
      <button
        onClick={() => setIndex((index + 1) % total)}
        className="absolute right-6 top-1/2 -translate-y-1/2 text-white text-4xl z-10"
      >
        ›
      </button>
    </section>
  );
}