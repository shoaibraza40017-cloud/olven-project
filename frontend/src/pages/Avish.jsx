import React, { useEffect, useState, useContext } from "react";
import axios from "axios";
import { ShopContext } from "../context/ShopContext";
import HeroSlider from "../components/HeroSlider";
import ProductCard from "../components/ProductCard";

export default function Avish() {
  const { backendUrl } = useContext(ShopContext);

  const [heroBanners, setHeroBanners] = useState([]);
  const [products, setProducts] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const bannerRes = await axios.get(`${backendUrl}/api/admin/hero`);
        const productRes = await axios.get(
          backendUrl + "/api/avish-products/avish-list"
        );

        setHeroBanners(bannerRes.data.hero ? [bannerRes.data.hero] : []);

        setProducts(productRes.data.products || []);
      } catch (err) {
        console.error(err);
      }
    };

    fetchData();
  }, [backendUrl]);

  return (
    <main className="pt-20 bg-white">
      {/* HERO SLIDER */}
      <HeroSlider banners={heroBanners} />

      {/* PRODUCTS */}
      <section className="max-w-7xl mx-auto px-4 py-16">
        <h2 className="text-3xl font-bold text-center mb-12">
          New Arrivals
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
          {products.map((item) => (
            <ProductCard key={item._id} {...item} />
          ))}
        </div>
      </section>
    </main>
  );
}