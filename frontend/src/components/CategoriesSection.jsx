import React, { useEffect, useRef } from "react";
import { FaFire, FaTruck, FaTags, FaUndo, FaMoneyBillWave} from "react-icons/fa";

const CategoriesSection = () => {
  const marqueeRef = useRef(null);
  const animationRef = useRef(null);
  const positionRef = useRef(0);
  const lastTimestampRef = useRef(null);
  const isPausedRef = useRef(false);

  useEffect(() => {
    const marquee = marqueeRef.current;
    if (!marquee) return;

    const totalWidth = marquee.scrollWidth;
    const halfWidth = totalWidth / 2;

    const speed = 60; // slightly slower = more premium feel

    const animate = (timestamp) => {
      if (!marquee) return;

      if (lastTimestampRef.current === null) {
        lastTimestampRef.current = timestamp;
        animationRef.current = requestAnimationFrame(animate);
        return;
      }

      let deltaTime = (timestamp - lastTimestampRef.current) / 1000;
      if (deltaTime > 0.05) deltaTime = 0.05;

      if (!isPausedRef.current) {
        positionRef.current -= speed * deltaTime;
        if (positionRef.current <= -halfWidth) {
          positionRef.current += halfWidth;
        }
        marquee.style.transform = `translate3d(${positionRef.current}px, 0, 0)`;
      }

      lastTimestampRef.current = timestamp;
      animationRef.current = requestAnimationFrame(animate);
    };

    animationRef.current = requestAnimationFrame(animate);

    return () => {
      if (animationRef.current) cancelAnimationFrame(animationRef.current);
    };
  }, []);

  const items = [
    { icon: <FaFire className="text-orange-400 text-[10px] md:text-xs" />, text: "Flat 10% Off on selected styles" },
    { icon: <FaTruck className="text-emerald-400 text-[10px] md:text-xs" />, text: "Free Shipping above ₹1499" },
    { icon: <FaTags className="text-pink-400 text-[10px] md:text-xs" />, text: "New Arrivals just dropped" },
    { icon: <FaUndo className="text-sky-400 text-[10px] md:text-xs" />, text: "Easy Returns within 7 days" },
    { icon: <FaMoneyBillWave className="text-yellow-400 text-[10px] md:text-xs" />, text: "Cash on Delivery Available" },
    { icon: <FaUndo className="text-sky-400 text-[10px] md:text-xs" />, text: "Estimated delivery: within 7 days" },
  ];

  return (
    <section
      className="w-full bg-gradient-to-r from-black via-neutral-900 to-black border-y border-white/10 overflow-hidden relative z-10"
      onMouseEnter={() => (isPausedRef.current = true)}
      onMouseLeave={() => (isPausedRef.current = false)}
    >
      <div className="flex items-center h-6 md:h-7 overflow-hidden">
        <div
          ref={marqueeRef}
          className="flex items-center gap-8 md:gap-12 text-white/90 text-[10px] md:text-xs font-medium tracking-wide whitespace-nowrap px-4"
          style={{
            willChange: "transform",
            transform: "translate3d(0,0,0)",
          }}
        >
          {[...Array(2)].map((_, i) => (
            <React.Fragment key={i}>
              {items.map((item, idx) => (
                <span
                  key={`${i}-${idx}`}
                  className="flex items-center gap-1.5 shrink-0"
                >
                  {item.icon}
                  <span className="text-white/80">{item.text}</span>
                  <span className="text-white/20 mx-2 md:mx-3">•</span>
                </span>
              ))}
            </React.Fragment>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CategoriesSection;