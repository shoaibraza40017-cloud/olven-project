import React, { useContext, useEffect, useState, useRef } from 'react';
import { ShopContext } from '../context/ShopContext';
import Title from './Title';
import ProductItem from './ProductItem';
import { assets } from '../assets/assets';

const LatestCollection = () => {
  const { products, navigate } = useContext(ShopContext);

  const [topwearCategory, setTopwearCategory] = useState([]);
  const [bottomwearCategory, setBottomwearCategory] = useState([]);
  const [imageCategory, setImageCategory] = useState('');
  const [filterProducts, setFilterProducts] = useState([]);

  const categoryRef = useRef(null);
  const [showScrollBtn, setShowScrollBtn] = useState(false);

  const handleTopwearClick = (value) => {
    setImageCategory('');
    if (topwearCategory.includes(value)) {
      setTopwearCategory([]);
    } else {
      setTopwearCategory([value]);
      setBottomwearCategory([]);
    }
  };

  const handleBottomwearClick = (value) => {
    setImageCategory('');
    if (bottomwearCategory.includes(value)) {
      setBottomwearCategory([]);
    } else {
      setBottomwearCategory([value]);
      setTopwearCategory([]);
    }
  };

  const handleImageCategoryClick = (value) => {
    setTopwearCategory([]);
    setBottomwearCategory([]);
    setImageCategory(value);
    // Small scroll after a tiny delay to allow re-render
  setTimeout(() => {
    window.scrollBy({ top: 200, behavior: 'smooth' });
  }, 100); // delay ensures DOM updates before scrolling
  };

  const applyFilter = () => {
    let productsCopy = products.filter(item => item.accessories === "Clothing");

    if (topwearCategory.length > 0) {
      productsCopy = productsCopy.filter(item => topwearCategory.includes(item.topwearCategory));
    } else if (bottomwearCategory.length > 0) {
      productsCopy = productsCopy.filter(item => bottomwearCategory.includes(item.bottomwearCategory));
    } else if (imageCategory) {
      productsCopy = productsCopy.filter(item =>
        (item.topwearCategory && item.topwearCategory.toLowerCase() === imageCategory.toLowerCase()) ||
        (item.bottomwearCategory && item.bottomwearCategory.toLowerCase() === imageCategory.toLowerCase())
      );
    }

    setFilterProducts(productsCopy);
  };

  useEffect(() => {
    applyFilter();
  }, [products, topwearCategory, bottomwearCategory, imageCategory]);

  useEffect(() => {
    const onScroll = () => {
      if (!categoryRef.current) return;
      const categoryBottom = categoryRef.current.getBoundingClientRect().bottom;
      setShowScrollBtn(categoryBottom < 0);
    };

    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const scrollToCategory = () => {
    if (categoryRef.current) {
      categoryRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  };

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const categories = [
    { name: "T-Shirt", image: assets.p_img27 },
    { name: "Shirt", image: assets.p_img52 },
    { name: "Hoodie", image: assets.p_img36 },
    { name: "Cargo", image: assets.joggers_image },
    { name: "Boxer", image: assets.p_img48 },
  ];

  return (
    <div>
 {/* 📸 IMAGE-BASED CATEGORY FILTER */}
      <section className="w-full px-4 md:px-[8vw] mt-5">
        <div className="px-4 text-xl md:text-2xl xl:text-3xl text-gray-800 font-bold font-serif text-center sm:text-start" >
          <Title text1={"Our"} text2={"Categories"} />
        </div>
        <div className="grid grid-cols-5 gap-[3px] xl:gap-2 w-full relative">
          {categories.map((category, index) => (
            <div
              // data-aos="zoom-in"
              // data-aos-delay={index * 200}
              key={index}
              onClick={() => handleImageCategoryClick(category.name)}
              className={`relative cursor-pointer rounded-md overflow-hidden ${
                index === 1 || index === 3
                  ? 'h-[230px] xl:h-[350px] mt-[30px]'
                  : index === 2
                  ? 'h-[250px] xl:h-[370px] mt-[10px]'
                  : 'h-[260px] xl:h-[380px]'
              } group`}
            >
              <img
                src={category.image}
                alt={category.name}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-black bg-opacity-50 group-hover:bg-opacity-0 transition duration-300"></div>
              <div className="absolute left-14 md:left-[110px] lg:left-[150px] xl:left-[200px] bottom-8 transform -translate-x-1/2 text-white text-sm xl:text-lg font-semibold rotate-90 whitespace-nowrap">
                {category.name}
              </div>
            </div>
          ))}
        </div>
      </section>
    <div className="md:px-[8vw] pt-4 md:pt-10 ">
      

     

      {/* 🧢 FILTER BUTTONS (TOPWEAR / BOTTOMWEAR) */}
      <div
        ref={categoryRef}
        className="flex flex-nowrap mb-2 sticky top-0 z-10 overflow-x-auto py-4 pl-2 bg-white"
        data-aos="zoom-in" data-aos-duration="1000"
      >
        {["T-Shirt", "Shirt", "Polo", "Denim"].map(category => (
          <button
            key={category}
            onClick={() => handleTopwearClick(category)}
            className={`px-4 py-1 border-[1.55px] font-semibold border-black text-[10px] md:text-xs xl:text-sm  transition-colors duration-200 whitespace-nowrap mr-2 ${
              topwearCategory.includes(category)
                ? 'bg-black text-white'
                : 'text-gray-800 bg-white hover:bg-gray-100'
            }`}
          >
            {category}
          </button>
        ))}
        {["Jeans", "Trousers", "Cargo", "Staright"].map(category => (
          <button
            key={category}
            onClick={() => handleBottomwearClick(category)}
            className={`px-4 border-[1.55px] py-1 border-black font-semibold text-[10px] md:text-xs xl:text-sm transition-colors duration-200 whitespace-nowrap mr-2 ${
              bottomwearCategory.includes(category)
                ? 'bg-black text-white'
                : 'text-gray-800 bg-white hover:bg-gray-100'
            }`}
          >
            {category}
          </button>
        ))}
      </div>

      {/* 🛍️ PRODUCT LIST */}
      <div className="px-4 text-xl md:text-2xl xl:text-3xl text-gray-800 font-bold font-serif text-center sm:text-start" data-aos="zoom-in">
        <Title text1="Latest" text2="Collections" />
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-1 z-0">
        {filterProducts.length > 0 ? (
          filterProducts.map((item, index) => (
            <div key={item._id} data-aos="zoom-in" data-aos-delay={(index % 5) * 10}>
              <ProductItem
                id={item._id}
                image={item.image}
                name={item.name}
                price={item.price}
                discount={item.discount}
                oldPrice={item.oldPrice}
              />
            </div>
          ))
        ) : (
          <div className="col-span-full text-center text-gray-500 py-10">
            No products match the selected filters.
          </div>
        )}
      </div>
    </div>
    </div>
  );
};

export default LatestCollection;
