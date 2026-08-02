import React, { useEffect, useState, useContext } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";
import { ShopContext } from "../context/ShopContext";
import { Helmet } from "react-helmet-async";
import { AvishShopContext } from "../context/AvishShopContext";

export default function AvishProductsDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { backendUrl } = useContext(ShopContext);
  const { addToCart } = useContext(AvishShopContext);
  const [product, setProduct] = useState(null);
  const [variants, setVariants] = useState([]);
  const [similarProducts, setSimilarProducts] = useState([]);
  const [activeImage, setActiveImage] = useState("");
  const [selectedSize, setSelectedSize] = useState("");
  const [qty, setQty] = useState(1);

  /* ===============================
     FETCH SINGLE PRODUCT
  =============================== */
  useEffect(() => {
    const fetchProduct = async () => {
      const res = await axios.get(
        `${backendUrl}/api/avish-products/avish-single/${id}`
      );
      setProduct(res.data.product);
      setActiveImage(res.data.product.image?.[0]);
    };
    fetchProduct();
  }, [id, backendUrl]);

  /* ===============================
     FETCH COLOR VARIANTS (parentId)
  =============================== */
  useEffect(() => {
    if (!product?.parentId) return;

    const fetchVariants = async () => {
      const res = await axios.get(
        `${backendUrl}/api/avish-products/variants/${product.parentId}`
      );
      setVariants(res.data.products);
    };

    fetchVariants();
  }, [product, backendUrl]);

  

  /* ===============================
     FETCH SIMILAR PRODUCTS
  =============================== */
  useEffect(() => {
    if (!product) return;

    const fetchSimilar = async () => {
      const res = await axios.get(
        `${backendUrl}/api/avish-products/avish-list`
      );

      const filtered = res.data.products.filter(
        (p) => p.category === product.category && p._id !== product._id
      );

      setSimilarProducts(filtered.slice(0, 4));
    };

    fetchSimilar();
  }, [product, backendUrl]);

  if (!product) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center">
        Loading product...
      </div>
    );
  }

  /* ===============================
     IMAGE SLIDER LOGIC
  =============================== */
  const currentIndex = product.image.indexOf(activeImage);

  const prevImage = () => {
    const newIndex =
      currentIndex === 0
        ? product.image.length - 1
        : currentIndex - 1;
    setActiveImage(product.image[newIndex]);
  };

  const nextImage = () => {
    const newIndex =
      currentIndex === product.image.length - 1
        ? 0
        : currentIndex + 1;
    setActiveImage(product.image[newIndex]);
  };

  return (
    <>
      {/* ================= SEO ================= */}
      <Helmet>
        <title>{product.name} | DudeDice</title>
        <meta name="description" content={product.description} />
        <meta property="og:title" content={product.name} />
        <meta property="og:image" content={product.image?.[0]} />
      </Helmet>

      <div className="max-w-7xl mx-auto px-4 py-16 grid md:grid-cols-2 gap-14">

        {/* ================= LEFT IMAGE GALLERY ================= */}
        <div className="flex gap-4">
          {/* Thumbnails */}
          <div className="flex flex-col gap-3">
            {product.image.map((img, i) => (
              <img
                key={i}
                src={img}
                onClick={() => setActiveImage(img)}
                className={`w-20 h-24 object-cover cursor-pointer border
                  ${activeImage === img ? "border-black" : "border-gray-300"}`}
              />
            ))}
          </div>

          {/* Main Image + Slider + Zoom */}
          <div className="relative flex-1 overflow-hidden border">
            <img
              src={activeImage}
              className="w-full h-[520px] object-cover transition-transform duration-300 hover:scale-125"
            />

            <button
              onClick={prevImage}
              className="absolute left-3 top-1/2 -translate-y-1/2 bg-white/80 px-3 py-1"
            >
              ‹
            </button>
            <button
              onClick={nextImage}
              className="absolute right-3 top-1/2 -translate-y-1/2 bg-white/80 px-3 py-1"
            >
              ›
            </button>
          </div>
        </div>

        {/* ================= RIGHT PRODUCT INFO ================= */}
        <div>
          <h1 className="text-2xl font-semibold">{product.name}</h1>
          <p className="text-gray-500">{product.secondaryName}</p>

          {/* PRICE */}
          <div className="flex items-center gap-3 mt-4">
            <span className="text-xl font-bold">₹{product.price}</span>
            <span className="line-through text-gray-400">
              ₹{product.oldPrice}
            </span>
            <span className="text-green-600 font-semibold">
              {product.discount}% OFF
            </span>
          </div>

          {/* COLORS */}
          <div className="mt-6">
            <h3 className="font-semibold mb-2">COLORS</h3>
            <div className="flex gap-3">
              {variants.map((v) => (
                <div
                  key={v._id}
                  onClick={() => navigate(`/product/${v._id}`)}
                  className={`border p-1 cursor-pointer
                    ${v._id === product._id
                      ? "border-black"
                      : "border-gray-300"}`}
                >
                  <img
                    src={v.image?.[0]}
                    alt={v.color}
                    className="w-14 h-16 object-cover"
                  />
                </div>
              ))}
            </div>
          </div>

          {/* SIZES */}
          <div className="mt-6">
            <h3 className="font-semibold mb-2">SIZES</h3>
            <div className="flex gap-3">
              {product.sizes.map((size) => {
                const outOfStock = product.availableQuantity === 0;

                return (
                  <button
                    key={size}
                    disabled={outOfStock}
                    onClick={() => setSelectedSize(size)}
                    className={`px-4 py-2 border
                      ${
                        outOfStock
                          ? "bg-gray-200 text-gray-400 cursor-not-allowed"
                          : selectedSize === size
                          ? "bg-black text-white border-black"
                          : "border-gray-400"
                      }`}
                  >
                    {size}
                  </button>
                );
              })}
            </div>
          </div>

          {/* QUANTITY */}
          <div className="flex items-center gap-4 mt-6">
            <button onClick={() => qty > 1 && setQty(qty - 1)}>-</button>
            <span>{qty}</span>
            <button
              onClick={() =>
                qty < product.availableQuantity && setQty(qty + 1)
              }
            >
              +
            </button>
          </div>

          {/* ADD TO CART */}
         <button
  disabled={!selectedSize}
  onClick={() => {
    addToCart(product._id, selectedSize, qty);
    navigate("/avish-cart");
  }}
  className={`mt-8 w-full py-4 text-lg transition
    ${
      selectedSize
        ? "bg-black text-white hover:bg-gray-800"
        : "bg-gray-300 text-gray-500 cursor-not-allowed"
    }`}
>
  ADD TO BAG
</button>

          {/* DETAILS */}
          <div className="mt-10 border-t pt-6">
            <h3 className="font-semibold mb-2">DETAILS</h3>
            <p className="text-gray-600">{product.description}</p>
          </div>
        </div>
      </div>

      {/* ================= SIMILAR PRODUCTS ================= */}
      <div className="max-w-7xl mx-auto px-4 pb-20">
        <h2 className="text-2xl font-semibold mb-6">
          Similar Products
        </h2>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {similarProducts.map((item) => (
            <div
              key={item._id}
              onClick={() => navigate(`/product/${item._id}`)}
              className="cursor-pointer"
            >
              <img
                src={item.image?.[0]}
                className="w-full h-[260px] object-cover"
              />
              <h3 className="mt-2 font-medium">{item.name}</h3>
              <p className="text-sm">₹{item.price}</p>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}