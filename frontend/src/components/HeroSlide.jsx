import React from "react";

export default function HeroSlide({ image, title, subtitle }) {
  return (
    <div className="min-w-full h-full flex-shrink-0 snap-start relative bg-black">

      {/* ✅ RESPONSIVE IMAGE FIX */}
      <img
        src={image}
        alt={title || "Hero Banner"}
        className="
          w-full h-full
          object-contain        /* mobile: full image visible */
          md:object-cover       /* tablet+: premium crop */
          object-center
        "
        loading="lazy"
        onError={(e) => {
          e.currentTarget.src = "/placeholder.jpg";
        }}
      />

      {/* ✅ DARK OVERLAY (better readability) */}
      <div className="absolute inset-0 bg-black/20 md:bg-black/30" />

      {/* ✅ TEXT */}
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="text-center text-white px-4 max-w-2xl">

          {title && (
            <h1 className="
              text-lg
              sm:text-xl
              md:text-3xl
              lg:text-5xl
              font-bold mb-2 md:mb-3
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
            ">
              {subtitle}
            </p>
          )}

        </div>
      </div>
    </div>
  );
}