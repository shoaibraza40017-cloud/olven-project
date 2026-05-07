import React from "react";
import { motion } from "framer-motion";

export default function HeroSlide({ image, title, subtitle, buttonText, buttonLink }) {
  return (
    <div className="min-w-full h-[70vh] md:h-[85vh] lg:h-screen flex-shrink-0 snap-start relative overflow-hidden">
      
      {/* IMAGE - Full cover on all devices */}
      <div className="absolute inset-0 w-full h-full">
        <img
          src={image}
          alt={title || "Hero Banner"}
          className="
            w-full h-full
            object-cover
            object-center
            scale-100
            [@supports(-webkit-touch-callout:none)]:object-contain
          "
          style={{ WebkitTransform: "translateZ(0)" }}
          loading="lazy"
          onError={(e) => {
            e.currentTarget.src = "/placeholder.jpg";
          }}
        />
      </div>

      {/* GRADIENT OVERLAY - Better text visibility */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent md:from-black/60 md:via-black/20 md:to-black/10" />

      {/* CONTENT - Bottom left on desktop */}
      <div className="absolute inset-0 flex items-center justify-center md:items-end md:justify-start">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="text-center md:text-left px-4 md:px-8 lg:px-16 pb-8 md:pb-12 lg:pb-20 w-full"
        >
          {/* Subtitle */}
          {subtitle && (
            <motion.p 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
              className="text-xs sm:text-sm md:text-base lg:text-lg text-white/90 uppercase tracking-wider mb-2 md:mb-3 font-medium drop-shadow-md"
            >
              {subtitle}
            </motion.p>
          )}

          {/* Title */}
          {title && (
            <motion.h1 
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.6 }}
              className="text-xl sm:text-2xl md:text-3xl lg:text-5xl xl:text-6xl font-bold text-white mb-3 md:mb-4 lg:mb-6 drop-shadow-2xl leading-tight max-w-2xl"
            >
              {title}
            </motion.h1>
          )}

          {/* Button */}
          {buttonText && (
            <motion.button
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8 }}
              className="mt-2 md:mt-4 px-6 md:px-8 py-2 md:py-3 bg-white text-black font-semibold rounded-full hover:bg-black hover:text-white transition-all duration-300 text-sm md:text-base shadow-lg hover:shadow-xl transform hover:scale-105"
              onClick={() => buttonLink && window.location.assign(buttonLink)}
            >
              {buttonText}
            </motion.button>
          )}
        </motion.div>
      </div>
    </div>
  );
}