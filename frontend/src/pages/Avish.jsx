import React, { useEffect, useRef, useState } from "react";

export default function App() {
  const scrollerRef = useRef(null);
  const [currentIndex, setCurrentIndex] = useState(0);
  const totalSlides = heroBanners.length;

  // Auto slide every 3 seconds
  useEffect(() => {
    const scroller = scrollerRef.current;
    if (!scroller) return;

    const interval = setInterval(() => {
      const nextIndex = (currentIndex + 1) % totalSlides;
      const slideWidth = scroller.clientWidth;
      
      scroller.scrollTo({
        left: nextIndex * slideWidth,
        behavior: "smooth"
      });
      
      setCurrentIndex(nextIndex);
    }, 3000); // 3 seconds

    return () => clearInterval(interval);
  }, [currentIndex, totalSlides]);

  // Update current index based on scroll position (for manual scroll)
  useEffect(() => {
    const scroller = scrollerRef.current;
    if (!scroller) return;

    const handleScroll = () => {
      const slideWidth = scroller.clientWidth;
      const newIndex = Math.round(scroller.scrollLeft / slideWidth) % totalSlides;
      setCurrentIndex(newIndex);
    };

    scroller.addEventListener('scroll', handleScroll);
    return () => scroller.removeEventListener('scroll', handleScroll);
  }, [totalSlides]);

  // Manual navigation functions
  const goToSlide = (index) => {
    const scroller = scrollerRef.current;
    if (!scroller) return;
    const slideWidth = scroller.clientWidth;
    scroller.scrollTo({
      left: index * slideWidth,
      behavior: "smooth"
    });
    setCurrentIndex(index);
  };

  const goToNext = () => {
    const nextIndex = (currentIndex + 1) % totalSlides;
    goToSlide(nextIndex);
  };

  const goToPrev = () => {
    const prevIndex = (currentIndex - 1 + totalSlides) % totalSlides;
    goToSlide(prevIndex);
  };

  return (
    <main className="pt-16 bg-gray-50">
      {/* HERO SCROLLER - REDUCED HEIGHT (h-[70vh] instead of h-screen) */}
      <section className="relative group">
        {/* Scrollable container */}
        <div 
          ref={scrollerRef}
          className="w-full h-[70vh] overflow-x-auto scroll-smooth snap-x snap-mandatory flex scrollbar-hide"
          style={{ scrollBehavior: "smooth", scrollbarWidth: "none", msOverflowStyle: "none" }}
        >
          {heroBanners.map((banner, index) => (
            <HeroSlide key={index} {...banner} />
          ))}
          {/* Duplicate first slide for seamless infinite scroll */}
          <HeroSlide {...heroBanners[0]} />
        </div>

        {/* LEFT ARROW - visible on hover */}
        <button 
          onClick={goToPrev}
          className="absolute left-4 top-1/2 -translate-y-1/2 bg-black/60 hover:bg-black text-white w-10 h-10 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity z-20"
          aria-label="Previous slide"
        >
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-6 h-6">
            <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 19.5L8.25 12l7.5-7.5" />
          </svg>
        </button>

        {/* RIGHT ARROW - visible on hover */}
        <button 
          onClick={goToNext}
          className="absolute right-4 top-1/2 -translate-y-1/2 bg-black/60 hover:bg-black text-white w-10 h-10 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity z-20"
          aria-label="Next slide"
        >
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-6 h-6">
            <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 4.5l7.5 7.5-7.5 7.5" />
          </svg>
        </button>

        {/* 4 DOTS (MIDDLE) */}
        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-3 z-20">
          {heroBanners.map((_, index) => (
            <button
              key={index}
              onClick={() => goToSlide(index)}
              className={`w-2.5 h-2.5 rounded-full transition-all ${
                currentIndex === index 
                  ? 'bg-white scale-125 w-6' 
                  : 'bg-white/60 hover:bg-white/80'
              }`}
              aria-label={`Go to slide ${index + 1}`}
            />
          ))}
        </div>
      </section>

      {/* COLLECTION - 24 PRODUCTS GRID (unchanged) */}
      <section className="max-w-8xl mx-auto px-4 md:px-8 py-20">
        <h2 className="text-3xl font-bold text-center mb-12">
          New Collection
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
          {products.map((item) => (
            <ProductCard key={item.id} {...item} />
          ))}
        </div>
      </section>
    </main>
  );
}

/* HERO SLIDE COMPONENT */
function HeroSlide({ title, subtitle, image }) {
  return (
    <div className="min-w-full h-[70vh] relative snap-center flex items-center justify-center text-white">
      <img
        src={image}
        alt={title}
        className="absolute inset-0 w-full h-full object-cover"
      />
      <div className="absolute inset-0 bg-black/40" />

      <div className="relative z-10 text-center px-6">
        <h1 className="text-5xl md:text-6xl font-bold tracking-wide">
          {title}
        </h1>
        <p className="mt-4 text-lg opacity-90">
          {subtitle}
        </p>

        <button className="mt-8 bg-black px-10 py-3 rounded-full hover:bg-white hover:text-black transition">
          Shop Now
        </button>
      </div>
    </div>
  );
}

/* PRODUCT CARD COMPONENT */
function ProductCard({ image, name, price }) {
  return (
    <div className="bg-white w-full shadow-sm hover:shadow-xl transition overflow-hidden">
      <div className="relative">
        <img
          src={image}
          alt={name}
          className="w-full h-96 object-cover"
        />
        <span className="absolute top-3 left-3 bg-black text-white text-xs px-2 py-1 rounded">
          NEW
        </span>
      </div>

      <div className="p-4">
        <h3 className="font-semibold truncate">{name}</h3>
        <p className="text-black font-bold mt-1">{price}</p>
      </div>
    </div>
  );
}

/* HERO BANNERS DATA */
const heroBanners = [
    {
    title: "DUDEDICE × AVISH",
    subtitle: "Limited Collaborator Drop",
    image:
      "https://images.unsplash.com/photo-1512436991641-6745cdb1723f?w=1200",
  },
  {
    title: "STREETWEAR 2026",
    subtitle: "Premium Clothing • Urban Style",
    image:
      "https://images.unsplash.com/photo-1520975916090-3105956dac38?w=1200",
  },
  {
    title: "OVERSIZED FITS",
    subtitle: "Comfort Meets Fashion",
    image:
      "https://images.unsplash.com/photo-1521334884684-d80222895322?w=1200",
  },
  {
    title: "WINTER COLLECTION",
    subtitle: "Hoodies • Jackets • Layers",
    image:
      "https://images.unsplash.com/photo-1542060748-10c28b62716f?w=1200",
  }
];

/* 24 PRODUCTS DATA - ALL WITH REAL UNSPLASH IMAGES */
const products = [
  // 1-4: original products
  {
    id: 1,
    name: "Printed Hoodie",
    price: "₹1,299",
    image: "https://images.unsplash.com/photo-1618354691438-25bc04584c23?w=600",
  },
  {
    id: 2,
    name: "Oversized T-Shirt",
    price: "₹799",
    image: "https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?w=600",
  },
  {
    id: 3,
    name: "Joggers",
    price: "₹1,499",
    image: "https://images.unsplash.com/photo-1593032465171-8a3c9d5b7a77?w=600",
  },
  {
    id: 4,
    name: "Denim Jacket",
    price: "₹2,199",
    image: "https://images.unsplash.com/photo-1541099649105-f69ad21f3246?w=600",
  },
  // 5-8: more hoodies & tees
  {
    id: 5,
    name: "Graphic Hoodie",
    price: "₹1,499",
    image: "https://images.unsplash.com/photo-1556905055-8f358a7a47b2?w=600",
  },
  {
    id: 6,
    name: "Classic Tee",
    price: "₹599",
    image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=600",
  },
  {
    id: 7,
    name: "Cargo Pants",
    price: "₹1,899",
    image: "https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?w=600",
  },
  {
    id: 8,
    name: "Varsity Jacket",
    price: "₹2,999",
    image: "https://images.unsplash.com/photo-1551537482-f2075a1d41f2?w=600",
  },
  // 9-12: streetwear staples
  {
    id: 9,
    name: "Skater Hoodie",
    price: "₹1,599",
    image: "https://images.unsplash.com/photo-1509942774463-acf339cf87c5?w=600",
  },
  {
    id: 10,
    name: "Striped Tee",
    price: "₹699",
    image: "https://images.unsplash.com/photo-1586790170083-2f9ceadc732d?w=600",
  },
  {
    id: 11,
    name: "Track Pants",
    price: "₹1,299",
    image: "https://images.unsplash.com/photo-1556909211-3696e5c072ed?w=600",
  },
  {
    id: 12,
    name: "Bomber Jacket",
    price: "₹2,499",
    image: "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=600",
  },
  // 13-16: fresh colours
  {
    id: 13,
    name: "Tie-Dye Hoodie",
    price: "₹1,699",
    image: "https://images.unsplash.com/photo-1556909190-eccf4a8bf97a?w=600",
  },
  {
    id: 14,
    name: "Pocket Tee",
    price: "₹649",
    image: "https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?w=600",
  },
  {
    id: 15,
    name: "Cargo Joggers",
    price: "₹1,599",
    image: "https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?w=600",
  },
  {
    id: 16,
    name: "Denim Vest",
    price: "₹1,899",
    image: "https://images.unsplash.com/photo-1593032465171-8a3c9d5b7a77?w=600",
  },
  // 17-20: more variety
  {
    id: 17,
    name: "Patchwork Hoodie",
    price: "₹1,899",
    image: "https://images.unsplash.com/photo-1618354691438-25bc04584c23?w=600",
  },
  {
    id: 18,
    name: "Retro Tee",
    price: "₹749",
    image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=600",
  },
  {
    id: 19,
    name: "Sweatpants",
    price: "₹1,399",
    image: "https://images.unsplash.com/photo-1556909211-3696e5c072ed?w=600",
  },
  {
    id: 20,
    name: "Leather Jacket",
    price: "₹3,499",
    image: "https://images.unsplash.com/photo-1551028719-00167b16eac5?w=600",
  },
  // 21-24: final four
  {
    id: 21,
    name: "Cropped Hoodie",
    price: "₹1,399",
    image: "https://images.unsplash.com/photo-1556909190-eccf4a8bf97a?w=600",
  },
  {
    id: 22,
    name: "Longline Tee",
    price: "₹849",
    image: "https://images.unsplash.com/photo-1586790170083-2f9ceadc732d?w=600",
  },
  {
    id: 23,
    name: "Zipped Joggers",
    price: "₹1,699",
    image: "https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?w=600",
  },
  {
    id: 24,
    name: "Puffer Vest",
    price: "₹2,299",
    image: "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=600",
  },
];