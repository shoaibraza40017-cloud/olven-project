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

    setTimeout(() => {
      categoryRef.current?.scrollIntoView({ behavior: "smooth" });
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
     IMAGE CATEGORIES (CIRCLE DESIGN)
  ========================= */

  const categories = [
    { name: "T-Shirt", image: assets.p_img27 },
    { name: "Shirt", image: assets.p_img52 },
    { name: "Hoodie", image: assets.p_img36 },
    { name: "Cargo", image: assets.joggers_image },
    { name: "Boxer", image: assets.p_img48 },
    { name: "Perfume", image: assets.p_img27 || "https://via.placeholder.com/150" }, // Add your perfume image
    { name: "Jeans", image: assets.p_img36 || "https://via.placeholder.com/150" }, // Add your jeans image
  ];

  return (
    <section className="w-full bg-white">

      {/* ================= SHOP BY CATEGORY (CIRCLE DESIGN) ================= */}
      <div className="px-4 md:px-10 py-10">
        <h2 className="text-2xl font-bold mb-6 text-center md:text-left">
          SHOP BY CATEGORY
        </h2>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-7 gap-6 md:gap-8">
          {categories.map((cat, i) => (
            <div
              key={i}
              onClick={() => handleImageCategoryClick(cat.name)}
              className="flex flex-col items-center group cursor-pointer"
            >
              {/* Circle Image Container */}
              <div className="relative w-24 h-24 md:w-28 md:h-28 lg:w-32 lg:h-32 rounded-full overflow-hidden bg-gradient-to-br from-gray-100 to-gray-200 shadow-md group-hover:shadow-xl transition-all duration-300 group-hover:scale-105">
                <img
                  src={cat.image}
                  alt={cat.name}
                  className="w-full h-full object-cover"
                />
                {/* Optional overlay on hover */}
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-all duration-300"></div>
              </div>
              
              {/* Category Name */}
              <span className="mt-3 text-sm font-semibold text-gray-700 group-hover:text-black transition-colors duration-300">
                {cat.name}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* ================= FILTER BAR ================= */}
      {/* <div
        ref={categoryRef}
        className="sticky top-[72px] z-20 bg-white border-y px-4 md:px-10 py-4 flex gap-3 overflow-x-auto"
      >
        {["T-Shirt", "Shirt", "Polo", "Hoodie"].map((cat) => (
          <button
            key={cat}
            onClick={() => handleTopwearClick(cat)}
            className={`px-5 py-2 rounded-full text-sm font-medium whitespace-nowrap
            ${
              topwearCategory === cat
                ? "bg-black text-white"
                : "border border-gray-300 text-gray-700"
            }`}
          >
            {cat}
          </button>
        ))}

        {["Jeans", "Trousers", "Cargo"].map((cat) => (
          <button
            key={cat}
            onClick={() => handleBottomwearClick(cat)}
            className={`px-5 py-2 rounded-full text-sm font-medium whitespace-nowrap
            ${
              bottomwearCategory === cat
                ? "bg-black text-white"
                : "border border-gray-300 text-gray-700"
            }`}
          >
            {cat}
          </button>
        ))}
      </div> */}

      {/* ================= PRODUCTS ================= */}
      <div className="px-3 sm:px-6 md:px-10 py-10">
        <h2 className="text-2xl font-bold mb-6 text-center md:text-left">
          NEW ARRIVALS
        </h2>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-5">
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