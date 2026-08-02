import React, {
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";

import axios from "axios";
import { motion } from "framer-motion";

import { ShopContext } from "../context/ShopContext";
import HeroSlider from "../components/HeroSlider";

const MOBILE_BREAKPOINT = 640;

const getIsMobile = () =>
  window.matchMedia(`(max-width: ${MOBILE_BREAKPOINT}px)`).matches;

const Accessories = () => {
  const { backendUrl } = useContext(ShopContext);

  const [heroBanners, setHeroBanners] = useState([]);
  const [heroLoading, setHeroLoading] = useState(true);
  const [isMobile, setIsMobile] = useState(getIsMobile());

  useEffect(() => {
    const mql = window.matchMedia(`(max-width: ${MOBILE_BREAKPOINT}px)`);

    const handleChange = (e) => setIsMobile(e.matches);

    if (mql.addEventListener) {
      mql.addEventListener("change", handleChange);
    } else {
      mql.addListener(handleChange);
    }

    setIsMobile(mql.matches);

    return () => {
      if (mql.removeEventListener) {
        mql.removeEventListener("change", handleChange);
      } else {
        mql.removeListener(handleChange);
      }
    };
  }, []);

  useEffect(() => {
    const fetchHero = async () => {
      try {
        setHeroLoading(true);

        const res = await axios.get(`${backendUrl}/api/arif/hero/arif`);

        if (res.data.success) {
          setHeroBanners(res.data.heroes || []);
        } else {
          setHeroBanners([]);
        }
      } catch (error) {
        console.error("Hero fetch error:", error);
        setHeroBanners([]);
      } finally {
        setHeroLoading(false);
      }
    };

    fetchHero();
  }, [backendUrl]);

  const filteredBanners = useMemo(() => {
    const device = isMobile ? "mobile" : "desktop";

    return heroBanners.filter((banner) => {
      if (!banner.isActive) return false;

      const type = String(banner.title || "").trim().toLowerCase();

      if (device === "mobile") {
        return type === "mobile";
      }

      return type === "desktop";
    });
  }, [heroBanners, isMobile]);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, []);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="w-full"
    >
      <section className="w-full relative">

        {heroLoading ? (
          <div className="w-full mt-16 h-[40vh] sm:h-[55vh] md:h-[70vh] lg:h-[85vh] flex items-center justify-center bg-gray-100">
            <div className="w-12 h-12 rounded-full border-4 border-black border-t-transparent animate-spin" />
          </div>
        ) : filteredBanners.length > 0 ? (
          <HeroSlider
            key={isMobile ? "mobile" : "desktop"}
            banners={filteredBanners}
          />
        ) : (
          <div className="h-[50vh] flex items-center justify-center">
            <h2 className="text-xl font-semibold text-gray-500">
              No Banner Found
            </h2>
          </div>
        )}

      </section>
    </motion.div>
  );
};

export default Accessories;