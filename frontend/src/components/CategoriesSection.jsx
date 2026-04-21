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

    const totalWidth = marquee.scrollWidth;
    const halfWidth = totalWidth / 2;

    const speed = 100; // smoother speed

    const animate = (timestamp) => {
      if (!marquee) return;

      if (lastTimestampRef.current === null) {
        lastTimestampRef.current = timestamp;
        animationRef.current = requestAnimationFrame(animate);
        return;
      }

      let deltaTime = (timestamp - lastTimestampRef.current) / 1000;

      if (deltaTime > 0.05) deltaTime = 0.05;

      // move right → left
      positionRef.current -= speed * deltaTime;

      // seamless loop
      if (positionRef.current <= -halfWidth) {
        positionRef.current += halfWidth;
      }

      marquee.style.transform = `translate3d(${positionRef.current}px, 0, 0)`;

      lastTimestampRef.current = timestamp;
      animationRef.current = requestAnimationFrame(animate);
    };

    animationRef.current = requestAnimationFrame(animate);

    return () => {
      if (animationRef.current) cancelAnimationFrame(animationRef.current);
    };
  }, []);

  return (
    <section className="w-full mt-2 md:mt-4 bg-black/95 backdrop-blur-md border-t border-white/10 overflow-hidden relative z-10">

      {/* MARQUEE CONTAINER */}
      <div className="flex items-center h-9 md:h-10 overflow-hidden">

        {/* SCROLL CONTENT */}
        <div
          ref={marqueeRef}
          className="flex items-center gap-10 text-white text-xs md:text-sm font-medium whitespace-nowrap"
          style={{
            willChange: "transform",
            transform: "translate3d(0,0,0)",
          }}
        >
          {/* ITEMS */}
          {[...Array(2)].map((_, i) => (
            <React.Fragment key={i}>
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
            </React.Fragment>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CategoriesSection;