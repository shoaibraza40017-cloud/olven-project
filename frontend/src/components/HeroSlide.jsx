import React from "react";

export default function HeroSlide({ image, title, subtitle }) {
  return (
    <div className="min-w-full h-full flex-shrink-0 snap-start relative">

      {/* ✅ IMAGE PERFECT FIT (ANY IMAGE WORKS) */}
      <img
        src={image}
        alt={title || "Hero Banner"}
        className="w-full h-full object-cover object-center"
        loading="lazy"
        onError={(e) => {
          e.currentTarget.src = "/placeholder.jpg";
        }}
      />

      {/* OVERLAY */}
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="text-center text-white px-4 max-w-2xl">

          {title && (
            <h1 className="text-xl sm:text-2xl md:text-4xl lg:text-5xl font-bold mb-3">
              {title}
            </h1>
          )}

          {subtitle && (
            <p className="text-sm sm:text-base md:text-lg lg:text-xl">
              {subtitle}
            </p>
          )}

        </div>
      </div>
    </div>
  );
}