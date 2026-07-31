import React from "react";

export default function HeroSlide({
  image,
  title,
  subtitle,
  buttonText,
  buttonLink,
  index,
}) {
  return (
    <div
      className="
        relative
        min-w-full
        w-full

        h-[72vh]
        sm:h-[78vh]
        md:h-[85vh]
        lg:h-[90vh]
        xl:h-screen

        overflow-hidden
        flex-shrink-0
        snap-start
      "
    >
      <img
        src={image}
        alt="Hero Banner"
        draggable={false}
        loading={index === 0 ? "eager" : "lazy"}
        fetchPriority={index === 0 ? "high" : "auto"}
        className="
          absolute
          inset-0

          w-full
          h-full

          object-cover
          object-center

          select-none
          pointer-events-none

          transition-all
          duration-500
        "
        style={{
          WebkitTransform: "translateZ(0)",
        }}
        onError={(e) => {
          e.currentTarget.src = "/placeholder.jpg";
        }}
      />

      <div
        className="
          absolute
          inset-0

          bg-gradient-to-r

          from-black/20
          via-transparent
          to-transparent

          lg:from-black/10
          lg:via-transparent
          lg:to-transparent
        "
      />
    </div>
  );
}