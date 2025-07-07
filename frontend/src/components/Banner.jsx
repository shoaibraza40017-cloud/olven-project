// import React, { useState } from "react";
// import { Swiper, SwiperSlide } from "swiper/react";
// import { FaDiceD20 } from "react-icons/fa";
// import { EffectCoverflow, Pagination, Autoplay } from "swiper/modules";
// import "swiper/css";
// import "swiper/css/effect-coverflow";
// import "swiper/css/pagination";

// import { assets } from "../assets/assets"; // Your image array

// const Banner = () => {
//   const [activeIndex, setActiveIndex] = useState(0);

//   return (
//     <div className="bg-white">
//       <div className="flex justify-center items-center py-5" data-aos="fade-down">
//         <h1 className="flex items-center gap-2 text-3xl md:text-3xl xl:text-4xl font-serif">
//           <span>
//             <FaDiceD20 />
//           </span>{" "}
//           DudeDice.
//         </h1>
//       </div>

//       <div className="slider-container pb-5" data-aos="zoom-in">
//         <Swiper
//           effect="coverflow"
//           grabCursor={true}
//           centeredSlides={true}
//           slidesPerView={"auto"}
//           loop={true}
//           autoplay={{
//             delay: 2000,
//             disableOnInteraction: false,
//           }}
//           coverflowEffect={{
//             rotate: 0,
//             stretch: 0,
//             depth: 100,
//             modifier: 2,
//             slideShadows: false,
//           }}
//           onSlideChange={(swiper) => setActiveIndex(swiper.realIndex)}
//           onSwiper={(swiper) => setActiveIndex(swiper.realIndex)}
//           modules={[EffectCoverflow, Pagination, Autoplay]}
//           className="mySwiper mx-auto xl:w-[85%] w-[90%]"
//         >
//           {assets.hero_slider_imgs.map((img, index) => (
//             <SwiperSlide
//               key={index}
//               className={`w-[320px] h-[440px] transition-all duration-300 ease-in-out ${
//                 index === activeIndex ? "" : "dimmed"
//               }`}
//             >
//               <img
//                 src={img}
//                 alt={`Slide ${index}`}
//                 className="w-full h-full object-cover "
//               />
//             </SwiperSlide>
//           ))}
//         </Swiper>
//       </div>
//     </div>
//   );
// };

// export default Banner;




// import React from "react";
// import Slider from "react-slick";
// import "slick-carousel/slick/slick.css";
// import "slick-carousel/slick/slick-theme.css";
// import { FaDiceD20 } from "react-icons/fa";
// import { assets } from "../assets/assets"; 

// // const arrowStyle = {
// //   position: "absolute",
// //   top: "50%",
// //   transform: "translateY(-50%)",
// //   fontSize: "2.3rem",
// //   color: "white",
// //   zIndex: 10,
// //   cursor: "pointer",
// //   padding: "0 10px",
// //   opacity: 0.8,
// //   transition: "opacity 0.3s ease",
// //   textShadow: "5px 5px 10px rgba(0, 0, 0, 0.6)",
// // };

// // const NextArrow = ({ onClick }) => (
// //   <div style={{ ...arrowStyle, right: "8px" }} onClick={onClick}>
// //     ❯
// //   </div>
// // );

// // const PrevArrow = ({ onClick }) => (
// //   <div style={{ ...arrowStyle, left: "8px" }} onClick={onClick}>
// //     ❮
// //   </div>
// // );

// const Banner = () => {
//   const settings = {
//     // dots: true,
//     infinite: true,
//     autoplay: true,
//     autoplaySpeed: 2000,
//     speed: 800,
//     fade: false,
//     slidesToShow: 1,
//     slidesToScroll: 1,
//     // nextArrow: <NextArrow />,
//     // prevArrow: <PrevArrow />,
//   };

//   const bannerImages = [
//     assets.banner_image1,
//     assets.banner_image2,
//     assets.banner_image3,
//     assets.banner_image4,
//     assets.banner_image5,
//     assets.banner_image6,
//   ];

 

//   return (
//    <div className="w-full overflow-hidden">
//     <h1 className="flex items-center justify-center py-3 xl:py-4 gap-2 text-3xl md:text-3xl xl:text-4xl font-serif">
//            <span>
//              <FaDiceD20 />
//            </span>{" "}
//            DudeDice.
//          </h1>
//      <Slider {...settings}>
//       {bannerImages.map((img, index) => (
//         <div key={index} className="">
//           <img src={img} alt={`Banner ${index + 1}`} className=" w-full xl:h-[480px] md:h-[380px] h-[440px] object-cover" style={{ opacity: 1 }}/>
//         </div>
//       ))}
//     </Slider>
//    </div>
//   );
// };

// export default Banner;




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
      <h1 className="flex items-center justify-center py-3 xl:py-4 gap-2 text-3xl md:text-3xl xl:text-4xl font-serif">
        <span><FaDiceD20 /></span> DudeDice.
      </h1>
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
