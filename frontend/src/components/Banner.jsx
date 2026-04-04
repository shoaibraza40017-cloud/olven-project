import React, { useContext, useEffect, useState } from "react";
import { ShopContext } from "../context/ShopContext";
import HeroSlider from "../components/HeroSlider";
import axios from "axios";
import { motion } from "framer-motion";
import { FaStar, FaGem } from "react-icons/fa";

const Accessories = () => {
  const { backendUrl } = useContext(ShopContext);

  const [heroBanners, setHeroBanners] = useState([]);
  const [heroLoading, setHeroLoading] = useState(true);

  /* ---------------- FETCH HERO ---------------- */
  useEffect(() => {
    const fetchHero = async () => {
      try {
        const res = await axios.get(
          `${backendUrl}/api/arif/hero/arif`
        );

        if (res.data.success) {
          setHeroBanners(res.data.heroes || []);
        }
      } catch (err) {
        console.log("Hero fetch error:", err);
      } finally {
        setHeroLoading(false);
      }
    };

    fetchHero();
  }, [backendUrl]);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="w-full min-h-[80vh]"
    >
      {/* ================= HERO SECTION ================= */}
      <section className="w-full relative">
        {heroLoading ? (
          /* 📱 Mobile-first Skeleton Loader */
          <div className="relative w-full mt-16 h-[40vh] xs:h-[45vh] sm:h-[55vh] md:h-[65vh] lg:h-[75vh] overflow-hidden">
            <motion.div 
              animate={{ 
                backgroundPosition: ['0% 0%', '100% 100%'],
              }}
              transition={{ duration: 1.5, repeat: Infinity }}
              className="absolute inset-0 bg-gradient-to-r from-gray-200 via-gray-300 to-gray-200 bg-[length:200%_200%]"
            />
            <div className="absolute inset-0 flex items-center justify-center px-4">
              <div className="text-center w-full max-w-xs sm:max-w-sm md:max-w-md">
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                  className="w-10 h-10 sm:w-12 sm:h-12 md:w-14 md:h-14 border-3 sm:border-4 border-gray-400 border-t-black rounded-full mx-auto mb-3 sm:mb-4"
                />
                <p className="text-sm sm:text-base md:text-lg text-gray-500">
                  Loading amazing products...
                </p>
              </div>
            </div>
          </div>
        ) : heroBanners.length > 0 ? (
          <motion.div
            initial={{ scale: 1.1, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.8 }}
            className="w-full"
          >
            <HeroSlider banners={heroBanners} />
          </motion.div>
        ) : (
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="w-full h-[35vh] xs:h-[40vh] sm:h-[45vh] md:h-[50vh] lg:h-[60vh] flex items-center justify-center bg-gradient-to-r from-gray-100 to-gray-200 px-4"
          >
            <div className="text-center w-full max-w-xs sm:max-w-sm md:max-w-md">
              <motion.div
                animate={{ 
                  scale: [1, 1.1, 1],
                  rotate: [0, 5, -5, 0]
                }}
                transition={{ duration: 3, repeat: Infinity }}
                className="text-4xl sm:text-5xl md:text-6xl mb-3 sm:mb-4"
              >
                ✨
              </motion.div>
              <p className="text-gray-500 text-sm sm:text-base md:text-lg">
                New arrivals coming soon!
              </p>
            </div>
          </motion.div>
        )}

        {/* 📱 Floating decorative elements - Hidden on mobile, visible on larger screens */}
        <motion.div
          animate={{ 
            y: [0, 20, 0],
            rotate: [0, 10, -10, 0]
          }}
          transition={{ duration: 6, repeat: Infinity }}
          className="hidden lg:block absolute top-20 right-10 text-white/20 text-4xl"
        >
          <FaStar />
        </motion.div>

        <motion.div
          animate={{ 
            y: [0, -20, 0],
            rotate: [0, -10, 10, 0]
          }}
          transition={{ duration: 7, repeat: Infinity }}
          className="hidden lg:block absolute bottom-20 left-10 text-white/20 text-4xl"
        >
          <FaGem />
        </motion.div>
      </section>
    </motion.div>
  );
};

export default Accessories;