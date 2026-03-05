import React, { useContext, useEffect, useState } from 'react'
import { Link, useParams, useNavigate } from 'react-router-dom'
import { ShopContext } from '../context/ShopContext';
import { assets } from '../assets/assets';
import RelatedProducts from '../components/RelatedProducts';
import { FaFacebookF, FaInstagram, FaTwitter, FaWhatsapp } from 'react-icons/fa';
import { toast } from 'react-toastify';
import SimilarColorProducts from '../components/SimilarColorProducts';
import ProductAccordion from '../components/ProductAccordian';
import { MdKeyboardArrowLeft } from "react-icons/md";
import ReviewSection from '../components/ReviewSection';
import { motion, AnimatePresence } from 'framer-motion';

const Products = () => {
  const { productId } = useParams();
  const { products, currency, addToCart, navigate } = useContext(ShopContext);
  const [productData, setProductData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [image, setImage] = useState('');
  const [size, setSize] = useState('');
  const [sizechartOpen, setSizechartOpen] = useState(false);
  const [sizechartimagesToggle, setSizechartimagesToggle] = useState('ViewSize');
  const [showAddToCartPopup, setShowAddToCartPopup] = useState(false);
  const [isImageZoomed, setIsImageZoomed] = useState(false);
  const [touchStart, setTouchStart] = useState(null);
  const [touchEnd, setTouchEnd] = useState(null);

  const navigateBack = useNavigate();
  const shareUrl = window.location.href;

  // Minimum swipe distance
  const minSwipeDistance = 50;

  const onTouchStart = (e) => {
    setTouchEnd(null);
    setTouchStart(e.targetTouches[0].clientX);
  };

  const onTouchMove = (e) => {
    setTouchEnd(e.targetTouches[0].clientX);
  };

  const onTouchEnd = () => {
    if (!touchStart || !touchEnd) return;
    
    const distance = touchStart - touchEnd;
    const isLeftSwipe = distance > minSwipeDistance;
    const isRightSwipe = distance < -minSwipeDistance;
    
    if (productData && productData.image && productData.image.length > 0) {
      const currentIndex = productData.image.indexOf(image);
      
      if (isLeftSwipe) {
        // Swipe left - next image
        const nextIndex = (currentIndex + 1) % productData.image.length;
        setImage(productData.image[nextIndex]);
      } else if (isRightSwipe) {
        // Swipe right - previous image
        const prevIndex = (currentIndex - 1 + productData.image.length) % productData.image.length;
        setImage(productData.image[prevIndex]);
      }
    }
  };

  // Fetch product data
  useEffect(() => {
    const fetchProductData = () => {
      setLoading(true);
      setError(null);
      
      try {
        console.log('Products array:', products);
        console.log('Looking for product ID:', productId);
        
        if (!products || products.length === 0) {
          setError('Products list is empty');
          setLoading(false);
          return;
        }

        const foundProduct = products.find(item => item._id === productId);
        
        if (foundProduct) {
          console.log('Product found:', foundProduct);
          setProductData(foundProduct);
          setImage(foundProduct.image[0]);
          setError(null);
        } else {
          console.log('Product not found with ID:', productId);
          setError('Product not found');
        }
      } catch (err) {
        console.error('Error fetching product:', err);
        setError('Failed to load product');
      } finally {
        setLoading(false);
      }
    };

    fetchProductData();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [productId, products]);

  const copyToClipboard = () => {
    navigator.clipboard.writeText(shareUrl);
    toast.success('Link copied to clipboard!');
  };

  const handleAddToCart = () => {
    if (!productData) return;
    
    if (productData.availableQuantity <= 0) {
      toast.error('Out of Stock');
      return;
    }
    if (!size) {
      toast.warning('Please select a size');
      return;
    }
    addToCart(productData._id, size);
    setShowAddToCartPopup(true);
    // toast.success('Added to cart!', {
    //   position: "bottom-center",
    //   autoClose: 2000,
    // });
    
    // setTimeout(() => setShowAddToCartPopup(false), 3000);
  };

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
    hidden: { y: 20, opacity: 0 },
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

  // Loading State
  if (loading) {
    return (
      <div className="min-h-screen mt-16 flex items-center justify-center bg-gradient-to-b from-gray-50 to-white">
        <div className="text-center">
          <motion.div
            animate={{
              scale: [1, 1.2, 1],
              rotate: [0, 360],
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
              ease: "easeInOut"
            }}
            className="w-20 h-20 border-4 border-gray-300 border-t-black rounded-full mx-auto mb-4"
          />
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-gray-600"
          >
            Loading product...
          </motion.p>
        </div>
      </div>
    );
  }

  // Error State
  if (error || !productData) {
    return (
      <div className="min-h-screen mt-16 flex items-center justify-center bg-gradient-to-b from-gray-50 to-white px-4">
        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="text-center max-w-md"
        >
          <motion.div
            animate={{
              y: [0, -10, 0],
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
            }}
            className="w-24 h-24 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-6"
          >
            <svg className="w-12 h-12 text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
            </svg>
          </motion.div>
          <h2 className="text-2xl font-bold mb-2">Product Not Found</h2>
          <p className="text-gray-600 mb-6">
            {error || "The product you're looking for doesn't exist or has been removed."}
          </p>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => navigate('/collection')}
            className="bg-black text-white px-8 py-3 rounded-xl font-medium"
          >
            Browse Collection
          </motion.button>
        </motion.div>
      </div>
    );
  }

  // Success State - Product found
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="min-h-screen mt-16 bg-gradient-to-b from-gray-50 to-white pt-4 sm:pt-10 pb-10 px-0 sm:px-4 md:px-6 lg:px-8"
    >
      {/* Product Data */}
      <motion.div 
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className='flex flex-col lg:flex-row gap-4 lg:gap-8'
      >
        {/* Product Images Section */}
        <motion.div 
          variants={itemVariants}
          className='flex-1 relative'
        >
          <div className='flex flex-col-reverse lg:flex-row gap-3'>
            {/* Thumbnail Images - Hidden on mobile, visible on desktop */}
            {productData.image && productData.image.length > 0 && (
              <motion.div 
                variants={itemVariants}
                className='hidden lg:flex lg:flex-col overflow-y-auto gap-2 lg:gap-3 p-2 lg:p-0 lg:w-24'
                style={{ maxHeight: '500px' }}
              >
                {productData.image.map((item, index) => (
                  <motion.img
                    key={index}
                    whileHover={{ scale: 1.1, borderColor: '#000' }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => {
                      setImage(item);
                    }}
                    src={item}
                    alt={`Product view ${index + 1}`}
                    className={`w-16 h-16 lg:w-20 lg:h-20 object-cover rounded-lg cursor-pointer border-2 transition-all duration-300 ${
                      image === item ? 'border-black shadow-lg' : 'border-transparent hover:border-gray-300'
                    }`}
                  />
                ))}
              </motion.div>
            )}

            {/* Main Image with Swipe Functionality */}
            <motion.div 
              variants={itemVariants}
              className='flex-1 relative overflow-hidden rounded-2xl bg-gray-50'
              onClick={() => !isImageZoomed && setIsImageZoomed(true)}
              onTouchStart={onTouchStart}
              onTouchMove={onTouchMove}
              onTouchEnd={onTouchEnd}
            >
              <motion.img
                key={image}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: isImageZoomed ? 1.5 : 1 }}
                transition={{ type: "spring", stiffness: 100 }}
                src={image || productData.image?.[0]}
                alt={productData.name}
                className={`w-full h-auto cursor-zoom-${isImageZoomed ? 'out' : 'in'} transition-all duration-300`}
                onClick={(e) => {
                  e.stopPropagation();
                  setIsImageZoomed(!isImageZoomed);
                }}
              />
              
              {/* Image Counter for Mobile */}
              {productData.image && productData.image.length > 1 && (
                <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 bg-black/70 text-white px-3 py-1 rounded-full text-sm lg:hidden">
                  {productData.image.indexOf(image) + 1} / {productData.image.length}
                </div>
              )}
              
              {/* Zoom Hint - Desktop only */}
              {!isImageZoomed && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 0.5 }}
                  className="hidden lg:block absolute bottom-4 right-4 bg-black text-white p-2 rounded-full text-xs"
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0zM10 7v3m0 0v3m0-3h3m-3 0H7" />
                  </svg>
                </motion.div>
              )}

              {/* Swipe Hint for Mobile */}
              {productData.image && productData.image.length > 1 && !isImageZoomed && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="lg:hidden absolute top-4 right-4 bg-black/70 text-white px-3 py-1 rounded-full text-xs flex items-center gap-1"
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
                  </svg>
                  <span>Swipe</span>
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                  </svg>
                </motion.div>
              )}
            </motion.div>

            {/* Back Button Mobile */}
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={() => navigateBack(-1)}
              className="absolute top-2 left-2 lg:hidden bg-white rounded-full p-2 shadow-lg z-10"
            >
              <MdKeyboardArrowLeft className="text-2xl" />
            </motion.button>
          </div>
        </motion.div>

        {/* Product Information */}
        <motion.div 
          variants={itemVariants}
          className='flex-1 px-4 lg:px-8'
        >
          {/* Category and Name */}
          <motion.div variants={itemVariants} className='space-y-2'>
            <motion.p 
              whileHover={{ x: 5 }}
              className='text-sm text-gray-500 uppercase tracking-wider'
            >
              {productData.subCategory || 'Category'}
            </motion.p>
            <h1 className='font-bold text-2xl lg:text-4xl text-gray-800'>
              {productData.name}
            </h1>
          </motion.div>

          {/* Price */}
          <motion.div 
            variants={itemVariants}
            className='mt-4 flex items-baseline gap-3'
          >
            <motion.span 
              key={productData.price}
              initial={{ scale: 1.2, color: '#000' }}
              animate={{ scale: 1, color: '#1f2937' }}
              className='text-3xl lg:text-4xl font-bold'
            >
              {currency}{productData.price}
            </motion.span>
            {productData.oldPrice && (
              <motion.span 
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                className='text-xl lg:text-2xl text-gray-400 line-through'
              >
                {currency}{productData.oldPrice}
              </motion.span>
            )}
          </motion.div>

          {/* Colors Available - Mobile */}
          {productData.secondaryName && (
            <motion.div variants={itemVariants} className='mt-4 lg:hidden'>
              <p className='text-sm font-medium mb-2'>Colors available</p>
              <SimilarColorProducts secondaryName={productData.secondaryName} />
            </motion.div>
          )}

          {/* Size Selection */}
          {productData.sizes && productData.sizes.length > 0 && (
            <motion.div variants={itemVariants} className='mt-6 space-y-3'>
              <div className='flex items-center justify-between'>
                <p className='font-medium'>Select Size</p>
                {productData.viewsizeimage && (
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => setSizechartOpen(true)}
                    className='text-sm text-gray-600 underline hover:text-black transition-colors'
                  >
                    View Size Guide
                  </motion.button>
                )}
              </div>

              <div className='flex flex-wrap gap-2'>
                {productData.sizes.map((item, index) => (
                  <motion.button
                    key={index}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => setSize(item)}
                    className={`px-4 py-2 rounded-lg border-2 transition-all duration-300 ${
                      item === size 
                        ? 'bg-black text-white border-black' 
                        : 'bg-gray-100 border-gray-200 hover:border-gray-400'
                    }`}
                  >
                    {item}
                  </motion.button>
                ))}
              </div>
            </motion.div>
          )}

          {/* Colors Available - Desktop */}
          {productData.secondaryName && (
            <motion.div variants={itemVariants} className='mt-6 hidden lg:block'>
              <p className='font-medium mb-2'>Colors available</p>
              <SimilarColorProducts secondaryName={productData.secondaryName} />
            </motion.div>
          )}

          {/* Stock Status */}
          <motion.div variants={itemVariants} className='mt-4'>
            {productData.availableQuantity > 0 ? (
              <motion.div 
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                className='flex items-center gap-2 text-sm text-green-600'
              >
                <span className='w-2 h-2 bg-green-600 rounded-full animate-pulse'></span>
                In Stock ({productData.availableQuantity} available)
              </motion.div>
            ) : (
              <motion.div 
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                className='flex items-center gap-2 text-sm text-red-600'
              >
                <span className='w-2 h-2 bg-red-600 rounded-full animate-pulse'></span>
                Out of Stock
              </motion.div>
            )}
          </motion.div>

          {/* Add to Cart Button */}
          <motion.div variants={itemVariants} className='mt-6'>
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={handleAddToCart}
              disabled={productData.availableQuantity <= 0}
              className={`w-full lg:w-auto px-12 py-4 rounded-xl text-sm font-semibold tracking-wider relative overflow-hidden ${
                productData.availableQuantity <= 0 
                  ? 'bg-gray-300 cursor-not-allowed' 
                  : 'bg-black text-white hover:bg-gray-800'
              }`}
            >
              <span className="relative z-10 flex items-center justify-center gap-2">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
                </svg>
                ADD TO CART
              </span>
            </motion.button>

            {/* Add to Cart Success Popup */}
            <AnimatePresence>
              {showAddToCartPopup && (
                <motion.div
                  initial={{ opacity: 0, y: 50 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 50 }}
                  className="fixed bottom-4 left-1/2 transform -translate-x-1/2 z-50 w-[90%] max-w-md"
                >
                  <div className="bg-white rounded-2xl shadow-2xl p-4 border-2 border-green-500">
                    <div className="flex items-center gap-3">
                      <motion.div
                        animate={{ scale: [1, 1.2, 1] }}
                        transition={{ duration: 0.5 }}
                        className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center"
                      >
                        <svg className="w-6 h-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                        </svg>
                      </motion.div>
                      <div className="flex-1">
                        <p className="font-semibold">Added to Cart!</p>
                        <p className="text-sm text-gray-600">{productData.name} - Size {size}</p>
                      </div>
                      <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={() => navigate('/cart')}
                        className="bg-black text-white px-4 py-2 rounded-lg text-sm"
                      >
                        View Cart
                      </motion.button>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>

          {/* Share Section */}
          <motion.div variants={itemVariants} className='mt-8'>
            <p className='text-sm font-medium mb-3'>Share this product</p>
            <div className='flex gap-3'>
              {[
                { icon: FaFacebookF, color: 'hover:text-blue-600', url: `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(shareUrl)}` },
                { icon: FaWhatsapp, color: 'hover:text-green-500', url: `https://api.whatsapp.com/send?text=${encodeURIComponent(shareUrl)}` },
                { icon: FaInstagram, color: 'hover:text-pink-500', url: 'https://www.instagram.com' },
                { icon: FaTwitter, color: 'hover:text-blue-400', url: `https://twitter.com/intent/tweet?url=${encodeURIComponent(shareUrl)}` },
              ].map((social, index) => (
                <motion.a
                  key={index}
                  whileHover={{ scale: 1.2, rotate: 5 }}
                  whileTap={{ scale: 0.9 }}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={copyToClipboard}
                  className={`text-gray-600 ${social.color} transition-colors`}
                >
                  <social.icon size={20} />
                </motion.a>
              ))}
            </div>
          </motion.div>
        </motion.div>
      </motion.div>

      {/* Product Accordions */}
      <motion.div 
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className='mt-8 px-4 lg:px-8'
      >
        {productData.description && (
          <ProductAccordion title="DESCRIPTION/DETAILS">
            <motion.div variants={itemVariants}>
              {productData.description
                .split('.')
                .filter(sentence => sentence.trim().length > 0)
                .map((sentence, index) => (
                  <motion.p 
                    key={index}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 }}
                    className='py-1 text-gray-600'
                  >
                    • {sentence.trim()}.
                  </motion.p>
                ))
              }
            </motion.div>
          </ProductAccordion>
        )}

        <ProductAccordion title="RETURNS">
          <motion.div variants={itemVariants} className="space-y-2">
            {[
              "100% Original Product",
              "Cash on Delivery is available on this product",
              "Easy Return Policy within 7 days"
            ].map((text, index) => (
              <motion.p 
                key={index}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1 }}
                className='flex items-center gap-2 text-gray-600'
              >
                <span className='w-1.5 h-1.5 bg-black rounded-full'></span>
                {text}
              </motion.p>
            ))}
          </motion.div>
        </ProductAccordion>
      </motion.div>

      {/* Reviews Section */}
      <motion.div
        variants={itemVariants}
        initial="hidden"
        animate="visible"
        className='mt-8 px-4 lg:px-8'
      >
        <ReviewSection productId={productData._id} />
      </motion.div>

      {/* Related Products */}
      <motion.div
        variants={itemVariants}
        initial="hidden"
        animate="visible"
        className='mt-12 px-4 lg:px-8'
      >
        <RelatedProducts 
          category={productData.category} 
          subCategory={productData.subCategory} 
          color={productData.color} 
          topwearCategory={productData.topwearCategory}
        />
      </motion.div>

      {/* Size Guide Modal */}
      <AnimatePresence>
        {sizechartOpen && productData.viewsizeimage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4"
            onClick={() => setSizechartOpen(false)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ type: "spring", stiffness: 300, damping: 25 }}
              className="bg-white rounded-2xl p-6 max-w-md w-full relative"
              onClick={(e) => e.stopPropagation()}
            >
              <motion.button
                whileHover={{ scale: 1.1, rotate: 90 }}
                whileTap={{ scale: 0.9 }}
                className="absolute top-4 right-4 text-gray-500 hover:text-black"
                onClick={() => setSizechartOpen(false)}
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </motion.button>

              <h2 className="text-2xl font-bold mb-6">Size Guide</h2>

              <div className='flex border-2 border-black rounded-lg overflow-hidden mb-6'>
                <button
                  onClick={() => setSizechartimagesToggle('ViewSize')}
                  className={`flex-1 py-3 text-center transition-all duration-300 ${
                    sizechartimagesToggle === "ViewSize" 
                      ? "bg-black text-white" 
                      : "bg-white text-black"
                  }`}
                >
                  View Size
                </button>
                <button
                  onClick={() => setSizechartimagesToggle('HowToMeasure')}
                  className={`flex-1 py-3 text-center transition-all duration-300 ${
                    sizechartimagesToggle === "HowToMeasure" 
                      ? "bg-black text-white" 
                      : "bg-white text-black"
                  }`}
                >
                  How To Measure
                </button>
              </div>

              <motion.div
                key={sizechartimagesToggle}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.3 }}
                className='w-full'
              >
                <img 
                  src={sizechartimagesToggle === "ViewSize" 
                    ? productData.viewsizeimage[0] 
                    : productData.viewsizeimage[1]
                  } 
                  alt="Size guide"
                  className="w-full h-auto rounded-lg"
                />
              </motion.div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};

export default Products;