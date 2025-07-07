import React, { useContext, useEffect, useState } from 'react'
import { Link, useParams,useNavigate } from 'react-router-dom'
import { ShopContext } from '../context/ShopContext';
import { assets } from '../assets/assets';
import RelatedProducts from '../components/RelatedProducts';
import { FaArrowLeft, FaArrowRight, FaFacebookF, FaInstagram, FaLinkedinIn, FaPinterestP, FaTwitter, FaWhatsapp } from 'react-icons/fa';
import { toast } from 'react-toastify';
import SimilarColorProducts from '../components/SimilarColorProducts';
import ProductAccordion from '../components/ProductAccordian';
import { MdKeyboardArrowLeft } from "react-icons/md";
import ReviewSection from '../components/ReviewSection';


const Products = () => {

  const {productId}=useParams();
  const {products,currency,addToCart,navigate} =useContext(ShopContext)
  const [productData,setProductData]=useState(false)
  const [activeTabDespReview, setActiveTabDespReview] = useState('description');

  const [image,setImage]=useState('')
  const [size,setSize]=useState('')


  const [sizechartOpen,setSizechartOpen] = useState(false)
  const [sizechartimagesToggle,setSizechartimagesToggle] = useState('ViewSize')

  const fetchProductData=async()=>{
      products.map((item)=>{
          if(item._id===productId){
              setProductData(item)
              setImage(item.image[0])
              return null;
            }
          })
        }

  const shareUrl = window.location.href; // Get the current page URL

  // Function to copy the link to the clipboard
  const copyToClipboard = () => {
    navigator.clipboard.writeText(shareUrl);
  };




// const [currentIndex, setCurrentIndex] = useState(0);
//   const [touchStart, setTouchStart] = useState(null);
//   const [touchEnd, setTouchEnd] = useState(null);

//   const handleSwipe = () => {
//     if (!touchStart || !touchEnd) return;

//     const distance = touchStart - touchEnd;
//     const threshold = 50; // Minimum distance for a swipe

//     if (distance > threshold && currentIndex < productData.image.length - 1) {
//       // Swiped left
//       setCurrentIndex(currentIndex + 1);
//     } else if (distance < -threshold && currentIndex > 0) {
//       // Swiped right
//       setCurrentIndex(currentIndex - 1);
//     }
//   };






const navigateBack = useNavigate();
  useEffect(()=>{
    fetchProductData()
      window.scrollTo({ top: 0, behavior: 'smooth' });
  },[productId,products])

  return productData? (
    <div className='px-0 sm:px-[5vw] md:px-[7vw] lg:px-[8vw] border-t-2 pt-0 sm:pt-10 transition-opacity ease-in duration-500 opacity-100 '>

      {/* Product Data */}
      <div className=' flex flex-col sm:flex-row'>
            {/* Product Images */}
            <div className=' flex-1 flex flex-col-reverse gap-3 sm:flex-row relative'>
               <div className=' flex sm:flex-col overflow-x-auto sm:overflow-y-scroll justify-between sm:justify-normal sm:w-[16%] w-full'>
                  {
                    productData.image.map((item,index)=>(
                      <img onClick={()=>setImage(item)} src={item} key={index} className=' w-[24%] sm:w-full sm:mb-3 flex-shrink-0 cursor-pointer '/>
                    ))
                  }
               </div>
               <div className=' w-full sm:w-[70%] '>
                  <img src={image} alt='' className=' w-full h-auto '/>
               </div>
               <button
                 onClick={() => navigateBack(-1)}
                 className="absolute top-0 left-0 sm:hidden inline p-2"
               >
                 <MdKeyboardArrowLeft className="text-2xl" />
               </button>

            </div>


    {/* <div className='flex-1 flex flex-col-reverse gap-3 sm:flex-row relative'>
     
      <div className='flex sm:flex-col overflow-x-auto sm:overflow-y-scroll justify-between sm:justify-normal sm:w-[16%] w-full'>
        {productData.image.map((item, index) => (
          <img
            key={index}
            src={item}
            onClick={() => setCurrentIndex(index)}
            className={`w-[24%] sm:w-full sm:mb-3 flex-shrink-0 cursor-pointer ${currentIndex === index ? ' border border-gray-500' : ''}`}
          />
        ))}
      </div>

     
      <div className='w-full sm:w-[70%]'>
        <img
          src={productData.image[currentIndex]}
          alt=''
          className='w-full h-auto'
          onTouchStart={(e) => setTouchStart(e.targetTouches[0].clientX)}
          onTouchMove={(e) => setTouchEnd(e.targetTouches[0].clientX)}
          onTouchEnd={handleSwipe}
        />
      </div>

     
      <button
        onClick={() => navigateBack(-1)}
        className='absolute top-0 left-0 sm:hidden inline p-2'
      >
        <MdKeyboardArrowLeft className='text-2xl' />
      </button>
    </div> */}


            {/* Product Information */}
            <div className=' flex-1 px-4 '>
            
            
                 <div className='  sm:mt-0 mt-4 '>
                    <h1 className=' text-gray-600'>{productData.subCategory}</h1>
                    <h1 className=' font-medium text-lg xl:text-3xl text-gray-700'>{productData.name}</h1>
                    <p className=' mt-4 md:mt-2 xl:mt-4 text-3xl md:text-xl xl:text-3xl font-medium'>{currency}{productData.price} 
                      <span className=' pl-5 line-through text-2xl text-gray-500'>{currency}{productData.oldPrice}</span>
                    </p>
                     <p className=' mt-3 flex sm:hidden '>Colors available</p>
                    <div className=' sm:mt-0 flex sm:hidden  '>
                       <SimilarColorProducts secondaryName={productData.secondaryName}  />
                    </div>
                  </div>
                  
                   
                  <div className=' flex flex-col gap-4 mt-5 md:mt-2 xl:mt-5'>
                    {/* <p>Select Size</p> */}
                    <div className=' flex items-center justify-between sm:justify-normal gap-0 sm:gap-5'>
                      <p>Select Size</p> 
                      <p onClick={()=> setSizechartOpen(true)} className=' underline text-gray-700 cursor-pointer text-sm xl:text-lg'>View Size Guide</p>
                    </div> 
                    <div className=' flex gap-2 -mt-2'>
                       {
                        productData.sizes.map((item,index)=>(
                          <button onClick={()=>setSize(item)} className={`border py-1 bg-gray-200 px-3 ${item===size?'border-black bg-orange-300':''}`} key={index}>{item}</button>
                        ))
                       }
                    </div>

                     <p className=' sm:flex hidden '>Colors available</p>
                     <div className=' sm:-mt-3 mt-0  sm:flex hidden '>
                        <SimilarColorProducts secondaryName={productData.secondaryName} />
                     </div> 

                     

                    {
                      sizechartOpen && (
                        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
                         <div className="bg-white py-2 px-4 m-2 rounded-sm shadow-lg max-w-md w-full relative">
                           <button
                             className="absolute top-2 right-2 text-gray-500 hover:text-black"
                             onClick={() => setSizechartOpen(false)}
                           >
                             X
                           </button>
                           <h2 className="text-xl font-semibold mb-4">Size Guide</h2>

                           <div className=' flex w-full'>
                             <p onClick={()=>setSizechartimagesToggle('ViewSize')}
                              className={`cursor-pointer w-[50%] text-center ${sizechartimagesToggle=="ViewSize"?" bg-black text-white border-2 border-black":"bg-white text-black border-2 border-black"}`}>View Size</p>

                             <p onClick={()=>setSizechartimagesToggle('HowToMeasure')} 
                             className={`cursor-pointer w-[50%] text-center ${sizechartimagesToggle=="ViewSize"?"bg-white text-black border-2 border-black" :"bg-black text-white border-2 border-black"}`}>How To Measure</p>
                           </div>

                           <div  className=' w-full mt-5'>
                              {
                                sizechartimagesToggle == "ViewSize" ? 
                                <div><img src={productData.viewsizeimage[0]} className="h-[300px] w-full" /></div>:
                                <div><img src={productData.viewsizeimage[1]} className="h-[300px] w-full" /></div>
                              }
                           </div>

                           
                         </div>
                       </div>
                      )
                    }


                  </div>

                  <div className=' my-3'>
                   {
                    productData.availableQuantity> 0 ? <div></div>:<div>  Product is not available, Out of Stock </div> 
                   } 
                  </div>

                
                 <div>
                  <button onClick={() => {
                       if (productData.availableQuantity <= 0) {
                         toast.error('Out of Stock');
                       } else {
                         addToCart(productData._id, size);
                       }
                     }}
                     className="bg-black text-white text-sm xl:text-sm active:bg-gray-700 px-16 py-3 xl:py-3">
                            ADD TO CART
                  </button>
                 </div>
                 
                  {/* <hr className=' mt-6 md:mt-3 xl:mt-6 sm:w-4/5'/> */}
                  {/* <div className=' text-sm md:text-xs xl:text-sm text-gray-500 mt-3 flex flex-col gap-1'>
                       <p>100% Original Product</p>
                       <p>Cash on Delivery is available on this product</p>
                       <p>Easy Return Policy within 7 days</p>
                  </div> */}

             

              <div className=' my-3'>
              
                
                
                <ProductAccordion title="DESCRIPTION/DETAILS">
                 {productData.description
                   .split('.')
                   .filter(sentence => sentence.trim().length > 0)
                   .map((sentence, index) => (
                     <p key={index} className=' py-1'>{sentence.trim()}.</p>
                   ))
                 }
               </ProductAccordion>


                <ProductAccordion title="RETURNS">
                  <div className="flex flex-col gap-1">
                    <p>100% Original Product</p>
                    <p>Cash on Delivery is available on this product</p>
                    <p>Easy Return Policy within 7 days</p>
                  </div>
                </ProductAccordion>
                
              </div>


                  {/* Sharing */}
                  <div className="flex items-center space-x-3">
                    <span className="text-gray-700 font-semibold">Share:</span>
                    
                    {/* Facebook */}
                    <a 
                      href={`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(shareUrl)}`} 
                      target="_blank" 
                      rel="noopener noreferrer" 
                      className="text-black hover:text-blue-600"
                      onClick={copyToClipboard}
                    >
                      <FaFacebookF size={20} />
                    </a>
              
                    {/* WhatsApp */}
                    <a 
                      href={`https://api.whatsapp.com/send?text=${encodeURIComponent(shareUrl)}`} 
                      target="_blank" 
                      rel="noopener noreferrer" 
                      className="text-black hover:text-green-500"
                      onClick={copyToClipboard}
                    >
                      <FaWhatsapp size={20} />
                    </a>
              
                    {/* Instagram (Opens Instagram, but no direct share option like WhatsApp/Facebook) */}
                    <a 
                      href="https://www.instagram.com" 
                      target="_blank" 
                      rel="noopener noreferrer" 
                      className="text-black hover:text-pink-500"
                      onClick={copyToClipboard}
                    >
                      <FaInstagram size={20} />
                    </a>
              
                    {/* Twitter */}
                    <a 
                      href={`https://twitter.com/intent/tweet?url=${encodeURIComponent(shareUrl)}`} 
                      target="_blank" 
                      rel="noopener noreferrer" 
                      className="text-black hover:text-blue-500"
                      onClick={copyToClipboard}
                    >
                      <FaTwitter size={20} />
                    </a>
                  </div>
            </div>

        </div>


      {/* Description and Review Section */}
      {/* <div className='mt-20'>
    
      <div className='flex'>
        <button 
          className={`border text-sm px-5 py-3 ${activeTabDespReview === 'description' ? 'bg-gray-200 font-bold' : ''}`}
          onClick={() => setActiveTabDespReview('description')}
        >
          Description
        </button>
        <button 
          className={`border text-sm px-5 py-3 ${activeTabDespReview === 'reviews' ? 'bg-gray-200 font-bold' : ''}`}
          onClick={() => setActiveTabDespReview('reviews')}
        >
          Reviews (120)
        </button>
      </div>

    
      {activeTabDespReview === 'description' && (
        <div className='flex flex-col gap-4 border px-6 text-gray-500 py-6 text-sm'>
          <p>{productData.description}</p>
        
        </div>
      )}

      
      {activeTabDespReview === 'reviews' && (
        <div className='border px-6 text-gray-500 py-6 text-sm'>
          <p>Customer reviews will be displayed here.</p>
        </div>
      )}
    </div> */}
{/* 
   <div className="px-4 py-8 bg-gray-100">
  <h2 className="text-2xl font-bold mb-6 text-center">Customer Reviews</h2>
  <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
    {[
      {
        name: "Riya Sharma",
        rating: 5,
        comment: "Great quality and fast delivery. Highly recommend!",
      },
      {
        name: "Amit Verma",
        rating: 4,
        comment: "Good product, but packaging could be improved.",
      },
      {
        name: "Sneha Patel",
        rating: 5,
        comment: "Loved the design! Looks exactly like the pictures.",
      },
    ].map((review, index) => (
      <div key={index} className="bg-white shadow-md rounded-lg p-5">
        <div className="flex items-center mb-2">
          <div className="font-semibold mr-2">{review.name}</div>
          <div className="flex text-yellow-500 text-sm">
            {"★".repeat(review.rating)}
            {"☆".repeat(5 - review.rating)}
          </div>
        </div>
        <p className="text-gray-700">{review.comment}</p>
      </div>
    ))}
  </div>
</div> */}


<div>
  <ReviewSection  productId={productData._id}/>
</div>



      {/* display related products */}
      <RelatedProducts category={productData.category} subCategory={productData.subCategory} color={productData.color} topwearCategory={productData.topwearCategory}/>

    </div>
  ): 
  <div className=' opacity-0'>No product found</div>
}

export default Products