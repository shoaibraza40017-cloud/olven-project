

import React from "react";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import { FaDiceD20 } from "react-icons/fa";
import { assets } from "../assets/assets"; // adjust path
import useScreenSize from "../hooks/useScreenSize"

const Banner = () => {
  const screenSize = useScreenSize();

  const settings = {
    infinite: true,
    autoplay: true,
    autoplaySpeed: 2000,
    speed: 800,
    slidesToShow: 1,
    slidesToScroll: 1,
  };

  // Conditional image arrays
  const smImages = [
    assets.banner_image1,
    assets.banner_image5,
  ];

  const mdImages = [
    assets.banner_image3,
    assets.banner_image4,
  ];

  const lgImages = [
    assets.banner_image2,
    assets.banner_image6,
  ];

  let bannerImages = smImages;
  if (screenSize === "md") bannerImages = mdImages;
  else if (screenSize === "lg" || screenSize === "xl") bannerImages = lgImages;

  return (
    <div className="w-full overflow-hidden">
      {/* <h1 className="flex items-center justify-center py-3 xl:py-4 gap-2 text-3xl md:text-3xl xl:text-4xl font-serif">
        <span><FaDiceD20 /></span> DudeDice.
      </h1> */}
      <Slider {...settings}>
        {bannerImages.map((img, index) => (
          <div key={index}>
            <img
              src={img}
              alt={`Banner ${index + 1}`}
              className="w-full xl:h-[470px] md:h-[380px] h-[440px] object-cover"
              style={{ opacity: 1 }}
            />
          </div>
        ))}
      </Slider>
    </div>
  );
};

export default Banner;
