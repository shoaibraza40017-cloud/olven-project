import React, { useContext, useEffect, useState } from "react";
import { ShopContext } from "../context/ShopContext";
import Title from "../components/Title";
import ProductItem from "../components/ProductItem";
import HeroSlider from "../components/HeroSlider";
import axios from "axios";

const Accessories = () => {
  const { products, search, showSearch, backendUrl } =
    useContext(ShopContext);

  const [filterProducts, setFilterProducts] = useState([]);
  const [heroBanners, setHeroBanners] = useState([]);
  const [heroLoading, setHeroLoading] = useState(true);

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

  return (
    <div className="w-full mt-16 border-t">

      {/* ================= HERO SECTION ================= */}
      <section className="w-full">

        {heroLoading ? (
          /* 🔥 Skeleton Loader */
          <div className="w-full h-[70vh] bg-gray-200 animate-pulse" />
        ) : heroBanners.length > 0 ? (
          <HeroSlider banners={heroBanners} />
        ) : (
          <div className="w-full h-[70vh] flex items-center justify-center bg-gray-100">
            <p className="text-gray-500 text-lg">
              No hero banners available
            </p>
          </div>
        )}

      </section>

      {/* ================= PRODUCT SECTION ================= */}
      <section className="mt-16 px-4 sm:px-8 md:px-16">

        <div className="flex justify-between text-2xl items-center mb-6">
          <Title text1={"Avish Products"} />
        </div>

        {filterProducts.length === 0 ? (
          <div className="text-center py-10 text-gray-500">
            No products found
          </div>
        ) : (
          <div
            className="
              grid 
              grid-cols-2 
              sm:grid-cols-3 
              md:grid-cols-4 
              lg:grid-cols-5 
              gap-6
            "
          >
            {filterProducts.map((item) => (
              <ProductItem
                key={item._id}
                id={item._id}
                image={item.image}
                name={item.name}
                price={item.price}
                discount={item.discount}
                oldPrice={item.oldPrice}
              />
            ))}
          </div>
        )}

      </section>
    </div>
  );
};

export default Accessories;