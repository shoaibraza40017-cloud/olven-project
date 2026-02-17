import React, { useContext, useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { ShopContext } from "../context/ShopContext";
import { toast } from "react-toastify";
import SimilarColorProducts from "../components/SimilarColorProducts";
import ProductAccordion from "../components/ProductAccordian";
import RelatedProducts from "../components/RelatedProducts";
import ReviewSection from "../components/ReviewSection";
import { MdKeyboardArrowLeft } from "react-icons/md";

const Products = () => {
  const { productId } = useParams();
  const navigate = useNavigate();
  const { products, currency, addToCart } = useContext(ShopContext);

  const [productData, setProductData] = useState(null);
  const [image, setImage] = useState("");
  const [size, setSize] = useState("");
  const [sizechartOpen, setSizechartOpen] = useState(false);
  const [sizechartimagesToggle, setSizechartimagesToggle] = useState("ViewSize");

  useEffect(() => {
    if (!products || products.length === 0) return;

    const pid = Number(productId);

    const foundProduct = products.find(p => p.id === pid);

    if (!foundProduct) {
      setProductData(null);
      return;
    }

    setProductData(foundProduct);
    setImage(foundProduct.image?.[0] || "");
    window.scrollTo({ top: 0, behavior: "smooth" });

  }, [productId, products]);

  if (!productData) {
    return <div className="p-10 text-center">Product not found</div>;
  }

  return (
    <div className="px-4 sm:px-[5vw] lg:px-[8vw] border-t pt-5">

      <div className="flex flex-col sm:flex-row gap-6">

        {/* Images */}
        <div className="flex-1 flex flex-col sm:flex-row gap-3 relative">
          <div className="flex sm:flex-col gap-2 sm:w-[15%]">
            {productData.image.map((img, i) => (
              <img
                key={i}
                src={img}
                onClick={() => setImage(img)}
                className="cursor-pointer border"
              />
            ))}
          </div>

          <div className="sm:w-[70%]">
            <img src={image} className="w-full" />
          </div>

          <button onClick={() => navigate(-1)} className="absolute top-0 left-0 sm:hidden">
            <MdKeyboardArrowLeft size={26} />
          </button>
        </div>

        {/* Info */}
        <div className="flex-1">
          <h2 className="text-gray-500">{productData.subCategory}</h2>
          <h1 className="text-2xl font-semibold">{productData.name}</h1>

          <p className="text-2xl mt-3">
            {currency}{productData.price}
            {productData.oldPrice > 0 && (
              <span className="line-through text-gray-400 ml-3">
                {currency}{productData.oldPrice}
              </span>
            )}
          </p>

          {/* Colors */}
          <div className="mt-4">
            <p>Colors available</p>
            <SimilarColorProducts secondaryName={productData.secondaryName} />
          </div>

          {/* Sizes */}
          <div className="mt-5">
            <div className="flex justify-between">
              <p>Select Size</p>
              <button
                className="underline"
                onClick={() => setSizechartOpen(true)}
              >
                View Size Guide
              </button>
            </div>

            <div className="flex gap-2 mt-2">
              {productData.sizes.map((s, i) => (
                <button
                  key={i}
                  onClick={() => setSize(s)}
                  className={`border px-3 py-1 ${
                    size === s ? "bg-orange-300 border-black" : "bg-gray-200"
                  }`}
                >
                  {s}
                </button>
              ))}
            </div>
          </div>

          {/* Add to cart */}
          <button
            onClick={() => {
              if (!size) return toast.error("Select size");
              if (productData.availableQuantity <= 0)
                return toast.error("Out of Stock");
              addToCart(productData.id, size);
            }}
            className="bg-black text-white px-10 py-3 mt-6"
          >
            ADD TO CART
          </button>

          {/* Accordions */}
          <div className="mt-6">
            <ProductAccordion title="DESCRIPTION">
              {productData.description}
            </ProductAccordion>
          </div>
        </div>
      </div>

      <ReviewSection productId={productData.id} />

      <RelatedProducts
        category={productData.category}
        subCategory={productData.subCategory}
        color={productData.color}
      />
    </div>
  );
};

export default Products;
