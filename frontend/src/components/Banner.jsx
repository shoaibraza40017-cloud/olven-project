import React from "react";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import { assets } from "../assets/assets";
import useScreenSize from "../hooks/useScreenSize";

/* =======================
   CUSTOM ARROWS
======================= */
const Arrow = ({ onClick, direction }) => (
  <div
    onClick={onClick}
    className={`absolute top-1/2 z-30 -translate-y-1/2 
      ${direction === "left" ? "left-5" : "right-5"} 
      bg-black/50 hover:bg-black/80 text-white 
      w-10 h-10 flex items-center justify-center 
      rounded-full cursor-pointer transition`}
  >
    {direction === "left" ? "‹" : "›"}
  </div>
);

const Banner = () => {
  const screenSize = useScreenSize();

  /* =======================
     SLIDER SETTINGS
  ======================= */
  const settings = {
    infinite: true,
    autoplay: true,
    autoplaySpeed: 3500,
    speed: 900,
    slidesToShow: 1,
    slidesToScroll: 1,
    arrows: true,
    dots: true,
    pauseOnHover: false,
    prevArrow: <Arrow direction="left" />,
    nextArrow: <Arrow direction="right" />,
    appendDots: dots => (
  <div className="absolute bottom-12 md:bottom-6 w-full z-40 pointer-events-auto">
    <ul className="flex justify-center gap-3">{dots}</ul>
  </div>
),
    customPaging: () => (
      <div className="w-3 h-3 rounded-full bg-white/70 hover:bg-white transition-all"></div>
    ),
  };

  /* =======================
     RESPONSIVE IMAGES
  ======================= */
  const images =
    screenSize === "lg" || screenSize === "xl"
      ? [
          assets.banner_image2,
          assets.banner_image6,
          assets.new_banner1,
        ]
      : [
          assets.banner_image1,
          assets.banner_image5,
        ];

  return (
    <section className="relative w-full overflow-hidden">
      <Slider {...settings}>
        {images.map((img, index) => (
          <div key={index} className="relative">
            {/* IMAGE */}
            <img
              src={img}
              alt="DudeDice Banner"
              className="w-full h-[420px] md:h-[480px] xl:h-[520px] object-cover"
            />

            {/* OVERLAY */}
            <div className="absolute inset-0 bg-black/35 z-10"></div>

            {/* CONTENT */}
            <div className="absolute inset-0 z-20 flex flex-col items-center justify-center text-center text-white px-4">
              <h1 className="text-3xl md:text-5xl font-bold tracking-wide">
                Summer Knit Essentials
              </h1>
              <p className="mt-3 text-sm md:text-lg opacity-90">
                Premium streetwear made to last
              </p>
              <button className="mt-6 bg-white text-black px-6 py-2 rounded-full font-medium hover:bg-black hover:text-white transition">
                Shop Collection
              </button>
            </div>
          </div>
        ))}
      </Slider>
    </section>
  );
};

export default Banner;