import React, { useContext, useEffect, useState } from "react";
import { ShopContext } from "../context/ShopContext";
import Title from "../components/Title";
import ProductItem from "../components/ProductItem";
import HeroSlider from "../components/HeroSlider";
import axios from "axios";
import { motion } from "framer-motion";
import { FaFilter, FaStar, FaGem, FaBolt } from "react-icons/fa"; // Fixed imports

const Accessories = () => {
  const { products, search, showSearch, backendUrl } =
    useContext(ShopContext);

  const [filterProducts, setFilterProducts] = useState([]);
  const [heroBanners, setHeroBanners] = useState([]);
  const [heroLoading, setHeroLoading] = useState(true);
  const [showFilters, setShowFilters] = useState(false);

  /* ---------------- FILTER LOGIC ---------------- */
  const applyFilter = () => {
    let productsCopy = products.filter(
      (item) => item.accessories === "Accessories"
    );

    if (showSearch && search) {
      const keys = search.toLowerCase().split(" ");
      productsCopy = productsCopy.filter((item) =>
        keys.some((k) =>
          item.name.toLowerCase().includes(k)
        )
      );
    }

    setFilterProducts(productsCopy);
  };

  useEffect(() => {
    applyFilter();
  }, [products, search, showSearch]);

  /* ---------------- FETCH HERO ---------------- */
  useEffect(() => {
    const fetchHero = async () => {
      try {
        const res = await axios.get(
          `${backendUrl}/api/admin/hero`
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

  // Animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { y: 30, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        type: "spring",
        stiffness: 100,
        damping: 12
      }
    }
  };

  const titleVariants = {
    hidden: { x: -50, opacity: 0 },
    visible: {
      x: 0,
      opacity: 1,
      transition: {
        type: "spring",
        stiffness: 100,
        damping: 15
      }
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="w-full min-h-screen mt-16 bg-gradient-to-b from-gray-50 to-white"
    >
      {/* ================= HERO SECTION ================= */}
      <section className="w-full relative">
        {heroLoading ? (
          /* 🔥 Animated Skeleton Loader */
          <div className="relative w-full h-[50vh] sm:h-[60vh] md:h-[70vh] overflow-hidden">
            <motion.div 
              animate={{ 
                backgroundPosition: ['0% 0%', '100% 100%'],
              }}
              transition={{ duration: 1.5, repeat: Infinity }}
              className="absolute inset-0 bg-gradient-to-r from-gray-200 via-gray-300 to-gray-200 bg-[length:200%_200%]"
            />
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="text-center">
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                  className="w-12 h-12 border-4 border-gray-400 border-t-black rounded-full mx-auto mb-4"
                />
                <p className="text-gray-500">Loading amazing avish products...</p>
              </div>
            </div>
          </div>
        ) : heroBanners.length > 0 ? (
          <motion.div
            initial={{ scale: 1.1, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.8 }}
          >
            <HeroSlider banners={heroBanners} />
          </motion.div>
        ) : (
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="w-full h-[40vh] sm:h-[50vh] md:h-[60vh] flex items-center justify-center bg-gradient-to-r from-gray-100 to-gray-200"
          >
            <div className="text-center">
              <motion.div
                animate={{ 
                  scale: [1, 1.1, 1],
                  rotate: [0, 5, -5, 0]
                }}
                transition={{ duration: 3, repeat: Infinity }}
                className="text-6xl mb-4"
              >
                ✨
              </motion.div>
              <p className="text-gray-500 text-base sm:text-lg">
                New arrivals coming soon!
              </p>
            </div>
          </motion.div>
        )}

        {/* Floating decorative elements - Using FaStar instead of FaSparkles */}
        <motion.div
          animate={{ 
            y: [0, 20, 0],
            rotate: [0, 10, -10, 0]
          }}
          transition={{ duration: 6, repeat: Infinity }}
          className="absolute top-20 right-10 text-white/20 text-4xl hidden lg:block"
        >
          <FaStar /> {/* Changed from FaSparkles to FaStar */}
        </motion.div>

        {/* Additional floating element */}
        <motion.div
          animate={{ 
            y: [0, -20, 0],
            rotate: [0, -10, 10, 0]
          }}
          transition={{ duration: 7, repeat: Infinity }}
          className="absolute bottom-20 left-10 text-white/20 text-4xl hidden lg:block"
        >
          <FaGem /> {/* Added another decorative element */}
        </motion.div>
      </section>

      {/* ================= PRODUCT SECTION ================= */}
      <motion.section
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="max-w-7xl mx-auto mt-8 sm:mt-12 md:mt-16 px-3 sm:px-4 md:px-6 lg:px-8 pb-10"
      >
        {/* Header with title and filter */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6 sm:mb-8">
          <motion.div variants={titleVariants} className="flex items-center gap-3">
            <div className="w-10 h-10 bg-black rounded-full flex items-center justify-center">
              <FaBolt className="text-white text-lg" /> {/* Changed from emoji to icon */}
            </div>
            <Title text1={"AVISH"} text2={"Products"} />
          </motion.div>

          {/* Product count with animation */}
          <motion.div 
            variants={itemVariants}
            className="flex items-center gap-4 w-full sm:w-auto"
          >
            <motion.div 
              whileHover={{ scale: 1.05 }}
              className="bg-gray-100 px-4 py-2 rounded-full text-sm"
            >
              <span className="font-semibold">{filterProducts.length}</span>
              <span className="text-gray-600 ml-1">Products</span>
            </motion.div>

            {/* Mobile filter button */}
            <button
              onClick={() => setShowFilters(!showFilters)}
              className="sm:hidden flex items-center gap-2 bg-black text-white px-4 py-2 rounded-full text-sm"
            >
              <FaFilter />
              Filter
            </button>
          </motion.div>
        </div>

        {/* Mobile filter panel */}
        {showFilters && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="sm:hidden bg-white rounded-xl p-4 mb-4 shadow-lg"
          >
            <div className="flex gap-2 overflow-x-auto pb-2">
              {['All', 'New', 'Popular', 'Sale'].map((filter) => (
                <button
                  key={filter}
                  className="px-4 py-2 bg-gray-100 rounded-full text-sm whitespace-nowrap hover:bg-black hover:text-white transition-colors"
                >
                  {filter}
                </button>
              ))}
            </div>
          </motion.div>
        )}

        {/* Products Grid */}
        {filterProducts.length === 0 ? (
          <motion.div 
            variants={itemVariants}
            className="text-center py-16 sm:py-20 bg-white rounded-2xl shadow-sm"
          >
            <motion.div
              animate={{ 
                scale: [1, 1.1, 1],
                rotate: [0, 5, -5, 0]
              }}
              transition={{ duration: 3, repeat: Infinity }}
              className="text-6xl mb-4"
            >
              🎯
            </motion.div>
            <p className="text-gray-500 text-base sm:text-lg mb-2">No products found</p>
            <p className="text-sm text-gray-400">Try adjusting your search or filter</p>
          </motion.div>
        ) : (
          <>
            {/* Grid with responsive columns */}
            <motion.div 
              variants={containerVariants}
              className="
                grid 
                grid-cols-2 
                sm:grid-cols-2 
                md:grid-cols-3 
                lg:grid-cols-4 
                xl:grid-cols-5 
                gap-2 sm:gap-3 md:gap-4 lg:gap-5
              "
            >
              {filterProducts.map((item, index) => (
                <motion.div
                  key={item._id}
                  variants={itemVariants}
                  custom={index}
                >
                  <ProductItem
                    id={item._id}
                    image={item.image}
                    name={item.name}
                    price={item.price}
                    discount={item.discount}
                    oldPrice={item.oldPrice}
                  />
                </motion.div>
              ))}
            </motion.div>
          </>
        )}
      </motion.section>

      {/* Error Boundary Comment - Add this to help with debugging */}
      {/* 
        If you still see errors, check:
        1. All icon imports are correct
        2. ProductItem component is properly imported
        3. HeroSlider component exists
        4. backendUrl is defined in context
      */}
    </motion.div>
  );
};

export default Accessories;