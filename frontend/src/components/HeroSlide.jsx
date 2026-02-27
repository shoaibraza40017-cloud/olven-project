import { useContext } from "react";
import { ShopContext } from "../context/ShopContext";

export default function HeroSlide({ image, title, subtitle }) {
  const { backendUrl } = useContext(ShopContext);

  return (
    <div className="w-full flex-shrink-0 snap-start relative">
      <img
        src={`${backendUrl}/uploads/hero/${image}`}
        className="w-full h-[70vh] object-cover"
        alt={title}
      />

      <div className="absolute inset-0 flex items-center justify-center bg-black/30">
        <div className="text-center text-white">
          <h1 className="text-5xl font-bold mb-4">{title}</h1>
          <p className="text-xl">{subtitle}</p>
        </div>
      </div>
    </div>
  );
}