import React, { useContext, useEffect, useState } from "react";
import { ShopContext } from "../context/ShopContext";
import Title from "../components/Title";
import ProductItem from "../components/ProductItem";
import HeroSlider from "../components/HeroSlider";
import axios from "axios";
import { assets } from "../assets/assets";

/* ✅ STATIC 2ND SECTION BANNERS (FIXED) */
const banner1 = assets.banner_image1;
const banner2 = assets.banner_image2;

const Accessories = () => {
  const { products, search, showSearch, backendUrl } =
    useContext(ShopContext);

  const [filterProducts, setFilterProducts] = useState([]);
  const [heroBanners, setHeroBanners] = useState([]);

  /* ---------------- FILTER LOGIC (UNCHANGED) ---------------- */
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

  /* ---------------- FETCH HERO BANNER ---------------- */
  useEffect(() => {
    const fetchHero = async () => {
      try {
        const res = await axios.get(
          `${backendUrl}/api/admin/hero`
        );
        setHeroBanners(res.data.heroes || []);
      } catch (err) {
        console.log(err);
      }
    };
    fetchHero();
  }, [backendUrl]);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  /* ---------------- STATIC COLLECTION BANNER ---------------- */
  // const collectionBanners = [
  //   { _id: 1, image: banner1 },
  //   { _id: 2, image: banner2 },
  // ];

  return (
    <div className="w-full mt-16 border-t">

      {/* ================= HERO (FULL WIDTH, NO GAP) ================= */}
      <section className="w-full">
        <HeroSlider banners={heroBanners} />
      </section>

      {/* ================= SECOND BANNER SECTION ================= */}
      {/* <section className="mt-12 px-4 sm:px-4 md:px-16">
        <h2 className="text-center text-2xl md:text-3xl font-semibold mb-6">
          NEW IN : COLLECTIONS
        </h2>

        <HeroSlider banners={collectionBanners} />
      </section> */}

      {/* ================= PRODUCT SECTION ================= */}
      <section className="mt-16 px-4 sm:px-8 md:px-16">

        <div className="flex justify-between text-2xl items-center mb-6">
          <Title text1={"Avish Products"} />
        </div>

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

      </section>
    </div>
  );
};

export default Accessories;