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

const MOBILE_BREAKPOINT = 768;

const Accessories = () => {
  const { backendUrl } = useContext(ShopContext);

  const [heroBanners, setHeroBanners] = useState([]);
  const [heroLoading, setHeroLoading] = useState(true);

  const [isMobile, setIsMobile] = useState(
    window.innerWidth <= MOBILE_BREAKPOINT
  );

  /* ===========================================
      DEVICE DETECT
  =========================================== */

  useEffect(() => {
    const handleResize = () => {
      const mobile = window.innerWidth <= MOBILE_BREAKPOINT;

      setIsMobile(mobile);

      console.log("====================================");
      console.log("Resize");
      console.log("Width :", window.innerWidth);
      console.log("Device :", mobile ? "Mobile" : "Desktop");
      console.log("====================================");
    };

    window.addEventListener("resize", handleResize);

    handleResize();

    return () =>
      window.removeEventListener(
        "resize",
        handleResize
      );
  }, []);

  /* ===========================================
      FETCH HERO
  =========================================== */

  useEffect(() => {
    const fetchHero = async () => {
      try {
        setHeroLoading(true);

        const res = await axios.get(
          `${backendUrl}/api/arif/hero/arif`
        );

        console.log("API Response :", res.data);

        if (res.data.success) {
          setHeroBanners(res.data.heroes || []);
        } else {
          setHeroBanners([]);
        }
      } catch (error) {
        console.log("Hero Error :", error);
      } finally {
        setHeroLoading(false);
      }
    };

    fetchHero();
  }, [backendUrl]);

  /* ===========================================
      FILTER HERO
  =========================================== */

  const filteredBanners = useMemo(() => {
    const device = isMobile ? "mobile" : "desktop";

    console.log("Current Device :", device);

    const banners = heroBanners.filter((item) => {
      const type = (item.title || "")
        .trim()
        .toLowerCase();

      console.log({
        id: item._id,
        title: item.title,
        active: item.isActive,
        match: type === device,
      });

      return (
        item.isActive &&
        type === device
      );
    });

    console.log("Filtered :", banners);

    return banners;
  }, [heroBanners, isMobile]);

  /* ===========================================
      DEBUG
  =========================================== */

  useEffect(() => {
    console.log("====================================");

    console.log("Window Width :", window.innerWidth);

    console.log(
      "Device :",
      isMobile ? "Mobile" : "Desktop"
    );

    console.log("All Heroes");

    console.table(heroBanners);

    console.log("Filtered Heroes");

    console.table(filteredBanners);

    console.log("====================================");
  }, [heroBanners, filteredBanners, isMobile]);

  /* ===========================================
      SCROLL TOP
  =========================================== */

  useEffect(() => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  }, []);

  /* ===========================================
      UI
  =========================================== */

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="w-full min-h-screen"
    >
      <section className="w-full relative">

        {heroLoading ? (
          <div className="w-full mt-16 h-[40vh] sm:h-[55vh] md:h-[70vh] lg:h-[85vh] flex items-center justify-center bg-gray-100">

            <div className="w-12 h-12 rounded-full border-4 border-black border-t-transparent animate-spin" />

          </div>
        ) : filteredBanners.length > 0 ? (
  <>
    {console.log(
      "Passing to HeroSlider:",
      filteredBanners.length,
      filteredBanners
    )}

    <HeroSlider
      key={isMobile ? "mobile" : "desktop"}
      banners={filteredBanners}
    />
  </>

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