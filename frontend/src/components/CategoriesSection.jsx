import React, { useEffect, useRef } from "react";
import {
  FaFire,
  FaTruck,
  FaTags,
  FaUndo,
  FaMoneyBillWave,
} from "react-icons/fa";

const CategoriesSection = () => {
  const marqueeRef = useRef(null);
  const animationRef = useRef(null);
  const positionRef = useRef(0);
  const lastTimestampRef = useRef(null);

  useEffect(() => {
    const marquee = marqueeRef.current;
    if (!marquee) return;

    // Get total width and half width for seamless loop
    const totalWidth = marquee.scrollWidth;
    const halfWidth = totalWidth / 2;
    
    // Speed: 120 pixels per second (faster right to left movement)
    const speed = 120;

    const animate = (timestamp) => {
      if (!marquee) return;
      
      // Initialize last timestamp
      if (lastTimestampRef.current === null) {
        lastTimestampRef.current = timestamp;
        animationRef.current = requestAnimationFrame(animate);
        return;
      }
      
      // Calculate time difference (in seconds)
      let deltaTime = (timestamp - lastTimestampRef.current) / 2000;
      
      // Cap delta time to prevent large jumps (max 50ms)
      if (deltaTime > 0.05) {
        deltaTime = 0.05;
      }
      
      // Update position - move RIGHT to LEFT (negative direction)
      positionRef.current -= speed * deltaTime;
      
      // Seamless reset when reaching half width
      if (positionRef.current <= -halfWidth) {
        positionRef.current += halfWidth;
      }
      
      // Apply transform with hardware acceleration
      marquee.style.transform = `translate3d(${positionRef.current}px, 0, 0)`;
      
      // Update last timestamp
      lastTimestampRef.current = timestamp;
      
      // Continue animation
      animationRef.current = requestAnimationFrame(animate);
    };
    
    // Start animation
    animationRef.current = requestAnimationFrame(animate);
    
    // Cleanup on unmount
    return () => {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
    };
  }, []);

  return (
    <section className="w-full bg-black overflow-hidden relative z-40">
      <div className="relative flex items-center h-10 md:h-12 overflow-hidden">
        <div 
          ref={marqueeRef}
          className="flex items-center gap-12 text-white text-xs md:text-sm font-medium whitespace-nowrap"
          style={{ 
            willChange: "transform",
            backfaceVisibility: "hidden",
            WebkitBackfaceVisibility: "hidden",
            WebkitFontSmoothing: "antialiased",
            transform: "translate3d(0, 0, 0)",
            transformStyle: "preserve-3d"
          }}
        >
          {/* First set of items */}
          <span className="flex items-center gap-2 shrink-0">
            <FaFire className="text-orange-400" />
            Flat 60% Off on selected styles – Limited Time Offer!
          </span>

          <span className="flex items-center gap-2 shrink-0">
            <FaTruck className="text-green-400" />
            Free Shipping on all orders above ₹777
          </span>

          <span className="flex items-center gap-2 shrink-0">
            <FaTags className="text-pink-400" />
            New Arrivals just dropped – Explore now
          </span>

          <span className="flex items-center gap-2 shrink-0">
            <FaUndo className="text-blue-400" />
            Easy Returns within 7 days
          </span>

          <span className="flex items-center gap-2 shrink-0">
            <FaMoneyBillWave className="text-yellow-400" />
            Cash on Delivery Available
          </span>

          {/* Duplicate set for seamless loop - exactly the same */}
          <span className="flex items-center gap-2 shrink-0">
            <FaFire className="text-orange-400" />
            Flat 60% Off on selected styles – Limited Time Offer!
          </span>

          <span className="flex items-center gap-2 shrink-0">
            <FaTruck className="text-green-400" />
            Free Shipping on all orders above ₹777
          </span>

          <span className="flex items-center gap-2 shrink-0">
            <FaTags className="text-pink-400" />
            New Arrivals just dropped – Explore now
          </span>

          <span className="flex items-center gap-2 shrink-0">
            <FaUndo className="text-blue-400" />
            Easy Returns within 7 days
          </span>

          <span className="flex items-center gap-2 shrink-0">
            <FaMoneyBillWave className="text-yellow-400" />
            Cash on Delivery Available
          </span>
        </div>
      </div>
    </section>
  );
};

export default CategoriesSection;