import { useContext } from "react";
import { ShopContext } from "../context/ShopContext";

export default function HeroSlide({ image, title, subtitle }) {
  const { backendUrl } = useContext(ShopContext);

  return (
    <div className="w-full flex-shrink-0 snap-start relative">
      {/* HERO IMAGE */}
      <img
        src={`${backendUrl}/uploads/hero/${image}`}
        alt={title || "Hero Banner"}
        className="w-full h-[70vh] object-cover"
        loading="lazy"
        onError={(e) => {
          e.currentTarget.src = "/placeholder.jpg";
        }}
      />

      {/* OVERLAY */}
      <div className="absolute inset-0 flex items-center justify-center bg-black/40">
        <div className="text-center text-white px-4">
          {title && (
            <h1 className="text-4xl md:text-5xl font-bold mb-4 drop-shadow-lg">
              {title}
            </h1>
          )}
          {subtitle && (
            <p className="text-lg md:text-xl drop-shadow">
              {subtitle}
            </p>
          )}
        </div>
      </div>
    </div>
  );
}