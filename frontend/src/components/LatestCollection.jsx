import React, { useContext, useEffect, useState, useRef } from "react";
import { ShopContext } from "../context/ShopContext";
import ProductItem from "./ProductItem";
import { assets } from "../assets/assets";

const LatestCollection = () => {
  const { products } = useContext(ShopContext);

  const [topwearCategory, setTopwearCategory] = useState("");
  const [bottomwearCategory, setBottomwearCategory] = useState("");
  const [imageCategory, setImageCategory] = useState("");
  const [filterProducts, setFilterProducts] = useState([]);

  const categoryRef = useRef(null);

  /* =========================
     CATEGORY HANDLERS
  ========================= */

  const handleTopwearClick = (value) => {
    setBottomwearCategory("");
    setImageCategory("");
    setTopwearCategory(topwearCategory === value ? "" : value);
  };

  const handleBottomwearClick = (value) => {
    setTopwearCategory("");
    setImageCategory("");
    setBottomwearCategory(bottomwearCategory === value ? "" : value);
  };

  const handleImageCategoryClick = (value) => {
    setTopwearCategory("");
    setBottomwearCategory("");
    setImageCategory(value);

    // 🔥 Smooth scroll to products
    setTimeout(() => {
      categoryRef.current?.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }, 150);
  };

  /* =========================
     APPLY FILTERS
  ========================= */

  useEffect(() => {
    let data = products.filter(
      (item) => item.accessories === "Clothing"
    );

    if (topwearCategory) {
      data = data.filter(
        (item) => item.topwearCategory === topwearCategory
      );
    }

    if (bottomwearCategory) {
      data = data.filter(
        (item) => item.bottomwearCategory === bottomwearCategory
      );
    }

    if (imageCategory) {
      data = data.filter(
        (item) =>
          item.topwearCategory === imageCategory ||
          item.bottomwearCategory === imageCategory
      );
    }

    setFilterProducts(data);
  }, [products, topwearCategory, bottomwearCategory, imageCategory]);

  /* =========================
     IMAGE CATEGORIES
  ========================= */

  const categories = [
    { name: "T-Shirt", image: assets.p_img27 },
    { name: "Shirt", image: assets.p_img52 },
    { name: "Hoodie", image: assets.p_img36 },
    { name: "Cargo", image: assets.joggers_image },
    { name: "Perfume", image: assets.p_img27 || "https://via.placeholder.com/150" },
    { name: "Jeans", image: assets.p_img36 || "https://via.placeholder.com/150" },
  ];

  return (
    <section className="w-full bg-white">

      {/* ================= SHOP BY CATEGORY ================= */}
      <div className="px-4 md:px-10 py-8">
        <h2 className="text-xl sm:text-2xl font-bold mb-5 text-center md:text-left">
          SHOP BY CATEGORY
        </h2>

        {/* 🔥 FIXED CATEGORY LAYOUT */}
        <div className="flex  justify-center gap-2 sm:gap-3 px-2">
          {categories.map((cat, i) => (
            <div
              key={i}
              onClick={() => handleImageCategoryClick(cat.name)}
              className="flex flex-col items-center w-[20%] sm:w-[16%] md:w-[12%] cursor-pointer group"
            >
              {/* Circle */}
              <div
                className={`w-12 h-12 sm:w-14 sm:h-14 md:w-20 md:h-20 rounded-full overflow-hidden transition-all duration-300
                ${
                  imageCategory === cat.name
                    ? "ring-2 ring-red-500 scale-105"
                    : "bg-gray-100 group-hover:scale-105"
                }`}
              >
                <img
                  src={cat.image}
                  alt={cat.name}
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Name */}
              <span className="mt-1 text-[11px] sm:text-xs text-center font-medium text-gray-700">
                {cat.name}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* ================= PRODUCTS ================= */}
      <div
        ref={categoryRef}
        className="px-3 sm:px-6 md:px-10 py-10"
      >
        <h2 className="text-xl sm:text-2xl font-bold mb-6 text-center md:text-left">
          NEW ARRIVALS
        </h2>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 sm:gap-5">
          {filterProducts.length > 0 ? (
            filterProducts.map((item) => (
              <ProductItem
                key={item._id}
                id={item._id}
                image={item.image}
                name={item.name}
                category={
                  item.topwearCategory || item.bottomwearCategory
                }
                price={item.price}
              />
            ))
          ) : (
            <div className="col-span-full text-center text-gray-500 py-12">
              No products found
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default LatestCollection;