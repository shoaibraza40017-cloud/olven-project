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

  const goTo = (i) => {
    ref.current.scrollTo({
      left: i * ref.current.clientWidth,
      behavior: "smooth",
    });
    setIndex(i);
  };

  return (
    <section className="relative">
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
        onClick={() => goTo((index - 1 + total) % total)}
        className="absolute left-6 top-1/2 -translate-y-1/2 text-white text-4xl"
      >
        ‹
      </button>
      <button
        onClick={() => goTo((index + 1) % total)}
        className="absolute right-6 top-1/2 -translate-y-1/2 text-white text-4xl"
      >
        ›
      </button>

      {/* DOTS */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-3">
        {banners.map((_, i) => (
          <span
            key={i}
            onClick={() => goTo(i)}
            className={`w-3 h-3 rounded-full cursor-pointer ${
              index === i ? "bg-black" : "bg-gray-300"
            }`}
          />
        ))}
      </div>
    </section>
  );
}