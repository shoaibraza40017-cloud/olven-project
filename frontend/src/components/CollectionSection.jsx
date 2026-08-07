import {ArrowRight} from "lucide-react";
import { useNavigate } from "react-router-dom";
import t1 from "../assets/home/t1.jpeg";
import t2 from "../assets/home/t2.jpeg";
import t3 from "../assets/home/t3.jpeg";
import t4 from "../assets/home/t4.jpeg";
import t5 from "../assets/home/t5.jpeg";
import t6 from "../assets/home/t6.jpeg";

const collections = [
  {
    title: "Summer Collection",
    desc: "Light. Cool. Effortless.",
    image: t1,
    large: true,
    button: true,
  },
  {
    title: "Essentials Collection",
    desc: "Timeless pieces. Everyday comfort.",
    image: t2,
  },
  {
    title: "Hoodies Collection",
    desc: "Layer up. Stay effortlessly cool.",
    image: t3,
  },
  {
    title: "Graphic Collection",
    desc: "Bold prints. Bolder statements.",
    image: t4,
  },
  {
    title: "Cargo Collection",
    desc: "Utility meets street style.",
    image: t5,
  },
  {
    title: "Oversized Collection",
    desc: "Relaxed fits. Maximum vibe.",
    image: t6,
  },
];

export default function CollectionSection() {
    const navigate = useNavigate();
  return (
    <section className="py-4 px-3 sm:px-4">
      <div className="max-w-8xl mx-auto">

        {/* Heading */}

        <div className="text-center mb-4">
        
          <h2 className="text-2xl md:text-3xl font-black uppercase">
            Explore Our Collections
          </h2>

          <p className="mt-4 text-gray-500">
            Curated fits for every vibe. Discover your style.
          </p>

          <div className="w-24 h-1 bg-black rounded-full mx-auto mt-5"></div>
        </div>

        {/* Grid - same structure on mobile and desktop, only sizes/gaps scale */}

        <div className="grid grid-cols-5 gap-2 sm:gap-5">

          {/* Left Large Card */}

          <div className="col-span-2 row-span-2">
            <CollectionCard {...collections[0]} navigate={navigate} />
          </div>

          {/* Right */}

          <div className="col-span-3 grid grid-cols-3 gap-2 sm:gap-5">

            <div className="col-span-2">
              <CollectionCard {...collections[1]} navigate={navigate} />
            </div>

            <CollectionCard {...collections[2]} navigate={navigate} />
            <CollectionCard {...collections[3]} navigate={navigate} />
            <CollectionCard {...collections[4]} navigate={navigate} />
            <CollectionCard {...collections[5]} navigate={navigate} />

          </div>

        </div>
      </div>
    </section>
  );
}

function CollectionCard({
  title,
  desc,
  image,
  large,
  button,
  navigate,
}) {
  return (
    <div
      className={`group relative overflow-hidden rounded-[10px] sm:rounded-[18px] ${
        large ? "h-[260px] sm:h-[620px]" : "h-[130px] sm:h-[300px]"
      }`}
    >
      <img
        src={image}
        alt={title}
        className={`
          absolute
          inset-0
          w-full
          h-full
          object-cover
          transition-all
          duration-700
          group-hover:scale-105

          ${
            large
              ? "object-[70%_center]"
              : title.includes("Hoodies")
              ? "object-[75%_center]"
              : title.includes("Cargo")
              ? "object-[70%_center]"
              : "object-center"
          }
        `}
      />

      <div className="absolute inset-0 bg-gradient-to-r from-black/20 via-black/5 to-transparent" />

      <div className="absolute inset-0 flex flex-col justify-end p-2.5 sm:p-8 text-white">
        <div className="max-w-[150px] sm:max-w-[260px]">
          <h3
            className={`uppercase font-black leading-tight ${
              large ? "text-sm sm:text-3xl" : "text-[10px] sm:text-xl"
            }`}
          >
            {title}
          </h3>

          <p
            className={`mt-1 sm:mt-4 text-white/90 ${
              large ? "text-[10px] sm:text-lg" : "hidden sm:block text-sm"
            }`}
          >
            {desc}
          </p>

          {button ? (
            <button
                onClick={() => navigate("/collection")}
                className="mt-2 sm:mt-8 bg-white text-black rounded-full px-3 py-1.5 sm:px-8 sm:py-4 text-[10px] sm:text-base font-semibold flex items-center gap-1.5 sm:gap-3 hover:gap-5 transition-all"
            >
              Shop Now
              <ArrowRight size={12} className="sm:hidden" />
              <ArrowRight size={18} className="hidden sm:block" />
            </button>
          ) : (
            <button
                onClick={() => navigate("/collection")}
                className="mt-2 sm:mt-8 w-7 h-7 sm:w-14 sm:h-14 rounded-full bg-white text-black flex items-center justify-center hover:scale-105 transition"
            >
              <ArrowRight size={12} className="sm:hidden" />
              <ArrowRight size={18} className="hidden sm:block" />
            </button>
          )}
        </div>
      </div>
    </div>
  );
}