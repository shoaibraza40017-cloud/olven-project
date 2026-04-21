import React from "react";

export default function HeroSlide({ image, title, subtitle }) {
  return (
    <div className="min-w-full h-[70vh] sm:h-[80vh] md:h-screen flex-shrink-0 snap-start relative overflow-hidden">

      {/* IMAGE */}
      <img
        src={image}
        alt={title || "Hero Banner"}
       className="
  w-full h-full
  object-cover     /* mobile full image */
  md:object-cover     /* desktop fill */
  bg-black            /* fills empty space nicely */
"
        loading="lazy"
        onError={(e) => {
          e.currentTarget.src = "/placeholder.jpg";
        }}
      />

      {/* GRADIENT OVERLAY (glass-friendly) */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-transparent to-black/40" />

      {/* CONTENT */}
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="text-center text-white px-4 max-w-2xl">

          {title && (
            <h1 className="
              text-lg
              sm:text-xl
              md:text-3xl
              lg:text-5xl
              font-bold mb-2 md:mb-3
              drop-shadow-lg
            ">
              {title}
            </h1>
          )}

          {subtitle && (
            <p className="
              text-xs
              sm:text-sm
              md:text-base
              lg:text-xl
              opacity-90
            ">
              {subtitle}
            </p>
          )}

        </div>
      </div>

    </div>
  );
}