import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function HeroSlide({ image, title, subtitle, isActive }) {
  const [imageError, setImageError] = useState(false);

  return (
    <div className="w-full flex-shrink-0 snap-start relative overflow-hidden">
      {/* Image with loading state */}
      <div className="relative w-full h-full">
        <img
          src={imageError ? "/placeholder.jpg" : image}
          alt={title || "Hero Banner"}
          className="w-full h-full object-cover"
          loading="lazy"
          onError={() => setImageError(true)}
        />
        
        
        <div className="" />
      </div>

    
    </div>
  );
}