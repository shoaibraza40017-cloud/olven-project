import React, { useState } from 'react'
import { assets } from '../assets/assets.js'
import axios from 'axios'
import { backendUrl } from '../App'
import { toast } from 'react-toastify'

const Add = ({token}) => {
  // All your state remains exactly the same
  const [image1,setImage1]=useState(false)
  const [image2,setImage2]=useState(false)
  const [image3,setImage3]=useState(false)
  const [image4,setImage4]=useState(false)
  const [image5,setImage5]=useState(false)
  const [image6,setImage6]=useState(false)
  const [image7,setImage7]=useState(false)
  const [image8,setImage8]=useState(false)

  const [sizeimage1,setSizeimage1]=useState(false)
  const [sizeimage2,setSizeimage2]=useState(false)

  const [name,setName]=useState("")
  const [secondaryName,setSecondaryName]=useState("")
  const [description,setDescription]=useState("")
  const [price,setPrice]=useState("")
  const [category,setCategory]=useState("")
  const [subCategory,setSubCategory]=useState("")
  const [bestseller,setBestseller]=useState(false)
  const [sizes,setSizes]=useState([])

  const [organicNonorganic,setOrganicNonorganic]=useState("")
  const [oldPrice,setOldPrice]=useState("")
  const [discount,setDiscount]=useState("")

  const [color,setColor]=useState("")
  const [availableQuantity,setAvailableQuantity]=useState("")
  const [accessories,setAaccessories]=useState("Accessories")
  const [accessoriesCategory,setAccessoriesCategory]=useState("")
  const [accessoriessubCategory,setAccessoriessubCategory]=useState("")

  const [topwearCategory,setTopwearCategory] = useState("")
  const [bottomwearCategory,setBottomwearCategory] = useState("")

  // New state for popups
  const [showConfirmationPopup, setShowConfirmationPopup] = useState(false)
  const [showSuccessPopup, setShowSuccessPopup] = useState(false)
  const [successMessage, setSuccessMessage] = useState("")
  const [parentId, setParentId] = useState("");

  // NEW: loader / disable state while product is uploading
  const [isSubmitting, setIsSubmitting] = useState(false)

  // NEW: toggle for custom color text input (color select stays exactly as it was)
  const [showCustomColor, setShowCustomColor] = useState(false)

  // Handle form submission with confirmation
  const handleSubmitWithConfirmation = (e) => {
    e.preventDefault()
    setShowConfirmationPopup(true)
  }

  // Handle actual form submission
  const onSubmitHandler = async() => {
    try {
        setIsSubmitting(true) // NEW: start loader / disable buttons
        setShowConfirmationPopup(false)
        
        const formData = new FormData()
        formData.append("name",name)
        formData.append("secondaryName",secondaryName)
        formData.append("parentId", parentId)
        formData.append("description",description)
        formData.append("price",price)
        formData.append("oldPrice",oldPrice)
        formData.append("discount",discount)
        formData.append("organicNonorganic",organicNonorganic)
        formData.append("category",category)
        formData.append("subCategory",subCategory)
        formData.append("topwearCategory",topwearCategory)
        formData.append("bottomwearCategory",bottomwearCategory)
        formData.append("availableQuantity",availableQuantity)
        formData.append("accessories",accessories)
        formData.append("accessoriesCategory",accessoriesCategory)
        formData.append("accessoriessubCategory",accessoriessubCategory)
        formData.append("bestseller",bestseller)
        formData.append("color",color)
        formData.append("sizes",JSON.stringify(sizes))

        image1 && formData.append("image1",image1)
        image2 && formData.append("image2",image2)
        image3 && formData.append("image3",image3)
        image4 && formData.append("image4",image4)
        image5 && formData.append("image5",image5)
        image6 && formData.append("image6",image6)
        image7 && formData.append("image7",image7)
        image8 && formData.append("image8",image8)

        sizeimage1 && formData.append("sizeimage1",sizeimage1)
        sizeimage2 && formData.append("sizeimage2",sizeimage2)

        const response = await axios.post(backendUrl+'/api/product/add',formData,{headers:{token}})
        
        if(response.data.success){
          setSuccessMessage(response.data.message)
          setShowSuccessPopup(true)
          
          setName('')
          setSecondaryName('')
          setDescription('')
          setPrice('')
          setSizes('')
          setBestseller('')
          setColor('')
          setOrganicNonorganic('')
          setTopwearCategory('')
          setBottomwearCategory('')
          setAvailableQuantity('')
          setAaccessories('')
          setAccessoriesCategory('')
          setAccessoriessubCategory('')
          setOldPrice('')
          setDiscount('')
          setImage1('')
          setImage2('')
          setImage3('')
          setImage4('')
          setImage5('')
          setImage6('')
          setImage7('')
          setImage8('')
          setSizeimage1('')
          setSizeimage2('')
          setShowCustomColor(false) // NEW: reset custom color toggle after successful add
        }else{
          toast.error(response.data.message, {
            position: "top-center",
            theme: "colored"
          });
        }
      } catch (error) {
          console.log(error)
          toast.error(error.message, {
            position: "top-center",
            theme: "colored"
          });
      } finally {
          setIsSubmitting(false) // NEW: stop loader / re-enable buttons
      }
  }

  return (
    <div className="min-h-screen bg-gray-50 py-4 sm:py-6 px-3 sm:px-6 lg:px-8 relative">
      {/* Confirmation Popup */}
      {showConfirmationPopup && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl shadow-2xl max-w-md w-full animate-fade-in">
            <div className="p-4 sm:p-6">
              <div className="flex items-center justify-center mb-4">
                <div className="w-14 h-14 sm:w-16 sm:h-16 bg-blue-100 rounded-full flex items-center justify-center">
                  <svg className="w-7 h-7 sm:w-8 sm:h-8 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                  </svg>
                </div>
              </div>
              <h3 className="text-lg sm:text-xl font-bold text-gray-900 text-center mb-2">Confirm Product Addition</h3>
              <p className="text-sm sm:text-base text-gray-600 text-center mb-6">Are you sure you want to add this product to your inventory?</p>
              
              {/* Product Summary */}
              <div className="bg-gray-50 rounded-lg p-4 mb-6">
                <h4 className="font-semibold text-gray-700 mb-2">Product Summary:</h4>
                <p className="text-sm text-gray-600 break-words"><span className="font-medium">Name:</span> {name || 'Not specified'}</p>
                <p className="text-sm text-gray-600 break-words"><span className="font-medium">Price:</span> ${price || 'Not specified'}</p>
                <p className="text-sm text-gray-600 break-words"><span className="font-medium">Category:</span> {category || 'Not specified'}</p>
                <p className="text-sm text-gray-600 break-words"><span className="font-medium">Color:</span> {color || 'Not specified'}</p>
              </div>

              <div className="flex flex-col sm:flex-row gap-3">
                <button
                  onClick={() => setShowConfirmationPopup(false)}
                  disabled={isSubmitting}
                  className="flex-1 px-4 py-2 bg-gray-100 hover:bg-gray-200 text-gray-700 font-medium rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  Cancel
                </button>
                <button
                  onClick={onSubmitHandler}
                  disabled={isSubmitting}
                  className="flex-1 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                >
                  {isSubmitting && (
                    <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></span>
                  )}
                  {isSubmitting ? 'Adding...' : 'Confirm & Add'}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* NEW: Full-screen upload loader overlay - shows until product upload completes */}
      {isSubmitting && !showConfirmationPopup && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-[60] p-4">
          <div className="bg-white rounded-2xl shadow-2xl p-6 sm:p-8 flex flex-col items-center gap-4 max-w-xs w-full">
            <div className="w-10 h-10 sm:w-12 sm:h-12 border-4 border-blue-600 border-t-transparent rounded-full animate-spin"></div>
            <p className="text-sm sm:text-base font-medium text-gray-700 text-center">Uploading product, please wait...</p>
          </div>
        </div>
      )}

      {/* Success Popup */}
      {showSuccessPopup && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl shadow-2xl max-w-md w-full animate-fade-in">
            <div className="p-4 sm:p-6">
              <div className="flex items-center justify-center mb-4">
                <div className="w-14 h-14 sm:w-16 sm:h-16 bg-green-100 rounded-full flex items-center justify-center">
                  <svg className="w-7 h-7 sm:w-8 sm:h-8 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
                  </svg>
                </div>
              </div>
              <h3 className="text-lg sm:text-xl font-bold text-gray-900 text-center mb-2">Success!</h3>
              <p className="text-sm sm:text-base text-gray-600 text-center mb-6">{successMessage || 'Product added successfully!'}</p>
              
              <button
                onClick={() => setShowSuccessPopup(false)}
                className="w-full px-4 py-2 bg-green-600 hover:bg-green-700 text-white font-medium rounded-lg transition-colors"
              >
                OK
              </button>
            </div>
          </div>
        </div>
      )}

      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-6 sm:mb-8">
          <h1 className="text-xl sm:text-2xl lg:text-3xl font-bold text-gray-900 break-words">DUDEDICE Admin - Add Products</h1>
          <p className="mt-1 sm:mt-2 text-xs sm:text-sm text-gray-600">Fill in the details below to add a new product to your inventory</p>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmitWithConfirmation} className="space-y-6 sm:space-y-8">
          {/* Image Upload Section - Medium size */}
          <div className="bg-white rounded-xl shadow-sm p-2 sm:p-6">
            <h2 className="text-base sm:text-lg font-semibold text-gray-900 mb-2 sm:mb-4">Product Images</h2>
            <p className="text-xs sm:text-sm text-gray-500 mb-3 sm:mb-4">Upload up to 8 product images</p>
            <div className="grid grid-cols-2 sm:grid-cols-8 gap-2">
              {[1, 2, 3, 4, 5, 6, 7, 8].map((num) => {
                const imageState = eval(`image${num}`);
                const setImage = eval(`setImage${num}`);
                return (
                  <label key={num} htmlFor={`image${num}`} className="cursor-pointer group">
                    <div className="relative w-25 h-25 sm:w-27 sm:h-27 rounded-lg border-2 border-dashed border-gray-300 hover:border-blue-400 transition-colors overflow-hidden bg-gray-50">
                      <img 
                        className="w-full h-full object-cover" 
                        src={!imageState ? assets.upload_area : URL.createObjectURL(imageState)}
                        alt={`Upload ${num}`}
                      />
                      <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-10 transition-all flex items-center justify-center">
                        <span className="text-white opacity-0 group-hover:opacity-100 text-xs font-medium bg-black bg-opacity-50 px-2 py-1 rounded">
                          {imageState ? 'Change' : 'Upload'}
                        </span>
                      </div>
                    </div>
                    <input type='file' id={`image${num}`} hidden onChange={(e)=>setImage(e.target.files[0])}/>
                  </label>
                );
              })}
            </div>
          </div>

          
          <div className="bg-white rounded-xl shadow-sm p-4 sm:p-6">
            <h2 className="text-base sm:text-lg font-semibold text-gray-900 mb-3 sm:mb-4">Basic Information</h2>
            <div className="space-y-4 sm:space-y-6">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6">
                <div>
                  <label className="block text-xs sm:text-sm font-medium text-gray-700 mb-1 sm:mb-2">
                    Product Name <span className="text-red-500">*</span>
                  </label>
                  <input 
                    onChange={(e)=>setName(e.target.value)} 
                    value={name} 
                    type='text' 
                    placeholder='e.g., Classic Cotton T-Shirt' 
                    required 
                    className="w-full px-3 sm:px-4 py-2 sm:py-2.5 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
                  />
                </div>
                <div>
                  <label className="block text-xs sm:text-sm font-medium text-gray-700 mb-1 sm:mb-2">
                    Secondary Name <span className="text-red-500">*</span>
                  </label>
                  <input 
                    onChange={(e)=>setSecondaryName(e.target.value)} 
                    value={secondaryName} 
                    type='text' 
                    placeholder='Same name for different colors' 
                    required 
                    className="w-full px-3 sm:px-4 py-2 sm:py-2.5 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
                  />
                  <p className="mt-1 text-[10px] sm:text-xs text-gray-500">Use same name for products with different colors</p>
                </div>
              </div>

              <div>
                <label className="block text-xs sm:text-sm font-medium text-gray-700 mb-1">
                  Parent Product ID (same for color variants)
                </label>
                <input
                  type="text"
                  value={parentId}
                  onChange={(e) => setParentId(e.target.value)}
                  placeholder="e.g. tshirt-oversized-101"
                  className="w-full px-3 py-2 text-sm border rounded-lg"
                />
                <p className="text-xs text-gray-500 mt-1">
                  Use SAME Parent ID for same product with different colors
                </p>
              </div>

              <div>
                <label className="block text-xs sm:text-sm font-medium text-gray-700 mb-1 sm:mb-2">
                  Product Description <span className="text-red-500">*</span>
                </label>
                <textarea 
                  onChange={(e)=>setDescription(e.target.value)} 
                  value={description} 
                  placeholder='Write a detailed description of your product...' 
                  required 
                  rows="3"
                  className="w-full px-3 sm:px-4 py-2 sm:py-2.5 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
                />
              </div>
            </div>
          </div>

          {/* Inventory Type and Basic Details */}
          <div className="bg-white rounded-xl shadow-sm p-4 sm:p-6">
            <h2 className="text-base sm:text-lg font-semibold text-gray-900 mb-3 sm:mb-4">Inventory Details</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
              <div>
                <label className="block text-xs sm:text-sm font-medium text-gray-700 mb-1 sm:mb-2">Type of Inventory</label>
                <select 
                  onChange={(e)=>setAaccessories(e.target.value)} 
                  className="w-full px-3 sm:px-4 py-2 sm:py-2.5 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 bg-white"
                >
                  <option value="NotSelected">Please Select</option>
                  <option value="Clothing">Arif Products</option>
                   <option value="Accessories">Avish Products</option>
                </select>
              </div>

              <div>
                <label className="block text-xs sm:text-sm font-medium text-gray-700 mb-1 sm:mb-2">Quantity Available</label>
                <input
                  type="number"
                  onChange={(e) => setAvailableQuantity(e.target.value)}
                  className="w-full px-3 sm:px-4 py-2 sm:py-2.5 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  placeholder="Enter quantity"
                />
              </div>

              <div className="sm:col-span-2 lg:col-span-2">
                <label className="block text-xs sm:text-sm font-medium text-gray-700 mb-1 sm:mb-2">Color</label>
                {/* Color select left exactly as it was - only added an "Other" option */}
                <select 
                  onChange={(e)=>{
                    const val = e.target.value;
                    if(val === "Other"){
                      setShowCustomColor(true);
                      setColor("");
                    } else {
                      setShowCustomColor(false);
                      setColor(val);
                    }
                  }} 
                  className="w-full px-3 sm:px-4 py-2 sm:py-2.5 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 bg-white"
                >
                  <option value="NotSelected">Please Select</option>
                  <option value="Red">Red</option>
                  <option value="White">White</option>
                  <option value="Black">Black</option>
                  <option value="Green">Green</option>
                  <option value="Blue">Blue</option>
                  <option value="Pink">Pink</option>
                  <option value="Yellow">Yellow</option>
                  <option value="Orange">Orange</option>
                  <option value="Purple">Purple</option>
                  <option value="Gold">Gold</option>
                  <option value="Silver">Silver</option>
                  {/* NEW: lets admin type a color that isn't in the list */}
                  <option value="Other">Other (Type manually)</option>
                </select>
                {/* NEW: shown only when "Other" is selected, sets the same `color` state */}
                {showCustomColor && (
                  <input
                    type="text"
                    value={color}
                    onChange={(e)=>setColor(e.target.value)}
                    placeholder="Type custom color e.g. Maroon"
                    className="w-full mt-2 px-3 sm:px-4 py-2 sm:py-2.5 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  />
                )}
              </div>
            </div>
          </div>

          {/* Clothing Categories */}
          <div className="bg-white rounded-xl shadow-sm p-4 sm:p-6">
            <h2 className="text-base sm:text-lg font-semibold text-gray-900 mb-3 sm:mb-4">Clothing Categories</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4 sm:gap-6">
              <div>
                <label className="block text-xs sm:text-sm font-medium text-gray-700 mb-1 sm:mb-2">Category</label>
                <select 
                  onChange={(e)=>setCategory(e.target.value)} 
                  className="w-full px-3 sm:px-4 py-2 sm:py-2.5 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 bg-white"
                >
                  <option value="NotSelected">Please Select</option>
                  <option value="Men">Men</option>
                  <option value="Women">Women</option>
                  <option value="Kids">Kids</option>
                </select>
              </div>

              <div>
                <label className="block text-xs sm:text-sm font-medium text-gray-700 mb-1 sm:mb-2">Sub Category</label>
                <select 
                  onChange={(e)=>setSubCategory(e.target.value)} 
                  className="w-full px-3 sm:px-4 py-2 sm:py-2.5 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 bg-white"
                >
                  <option value="NotSelected">Please Select</option>
                  <option value="Topwear">Topwear</option>
                  <option value="Bottomwear">Bottomwear</option>
                  <option value="Winterwear">Winterwear</option>
                </select>
              </div>

              <div>
                <label className="block text-xs sm:text-sm font-medium text-gray-700 mb-1 sm:mb-2">Top Wear Type</label>
                <select  
                  onChange={(e)=>setTopwearCategory(e.target.value)}  
                  className="w-full px-3 sm:px-4 py-2 sm:py-2.5 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 bg-white"
                >
                  <option value="NotSelected">Please Select</option>
                  <option value="T-Shirt">T-Shirt</option>
                  <option value="Shirt">Shirt</option>
                  <option value="Polo">Polo</option>
                  <option value="Denim">Denim</option>
                </select>
              </div>

              <div>
                <label className="block text-xs sm:text-sm font-medium text-gray-700 mb-1 sm:mb-2">Bottom Wear Type</label>
                <select 
                  onChange={(e)=>setBottomwearCategory(e.target.value)} 
                  className="w-full px-3 sm:px-4 py-2 sm:py-2.5 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 bg-white"
                >
                  <option value="NotSelected">Please Select</option>
                  <option value="Jeans">Jeans</option>
                  <option value="Trousers">Trousers</option>
                  <option value="Cargo">Cargo</option>
                  <option value="Staright">Straight</option>
                </select>
              </div>

              <div>
                <label className="block text-xs sm:text-sm font-medium text-gray-700 mb-1 sm:mb-2">Material Type</label>
                <select 
                  onChange={(e)=>setOrganicNonorganic(e.target.value)} 
                  className="w-full px-3 sm:px-4 py-2 sm:py-2.5 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 bg-white"
                >
                  <option value="NotSelected">Please Select</option>
                  <option value="OrganicCotton">Organic Cotton</option>
                  <option value="BambooFabric">Bamboo Fabric</option>
                  <option value="WoolSweaters">Wool Sweaters</option>
                  <option value="Polyester">Polyester</option>
                  <option value="Nylon">Nylon</option>
                  <option value="Rayon">Rayon</option>
                </select>
              </div>
            </div>
          </div>

          {/* Accessories Categories */}
          <div className="bg-white rounded-xl shadow-sm p-4 sm:p-6">
            <h2 className="text-base sm:text-lg font-semibold text-gray-900 mb-3 sm:mb-4">Accessories Categories</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
              <div>
                <label className="block text-xs sm:text-sm font-medium text-gray-700 mb-1 sm:mb-2">Accessories Category</label>
                <select 
                  onChange={(e)=>setAccessoriesCategory(e.target.value)} 
                  className="w-full px-3 sm:px-4 py-2 sm:py-2.5 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 bg-white"
                >
                  <option value="NotSelected">Please Select</option>
                  <option value="accesories-Men">Men</option>
                  <option value="accesories-Women">Women</option>
                  <option value="accesories-Kids">Kids</option>
                </select>
              </div>

              <div>
                <label className="block text-xs sm:text-sm font-medium text-gray-700 mb-1 sm:mb-2">Accessories Sub Category</label>
                <select 
                  onChange={(e)=>setAccessoriessubCategory(e.target.value)} 
                  className="w-full px-3 sm:px-4 py-2 sm:py-2.5 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 bg-white"
                >
                  <option value="NotSelected">Please Select</option>
                  <option value="Bag">Bag</option>
                  <option value="Shoes">Shoes</option>
                  <option value="Wallets">Wallets</option>
                  <option value="Earrings">Earrings</option>
                </select>
              </div>
            </div>
          </div>

          {/* Pricing */}
          <div className="bg-white rounded-xl shadow-sm p-4 sm:p-6">
            <h2 className="text-base sm:text-lg font-semibold text-gray-900 mb-3 sm:mb-4">Pricing</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
              <div>
                <label className="block text-xs sm:text-sm font-medium text-gray-700 mb-1 sm:mb-2">Price ($)</label>
                <input 
                  onChange={(e)=>setPrice(e.target.value)} 
                  value={price} 
                  type='number' 
                  placeholder='29.99' 
                  className="w-full px-3 sm:px-4 py-2 sm:py-2.5 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                />
              </div>

              <div>
                <label className="block text-xs sm:text-sm font-medium text-gray-700 mb-1 sm:mb-2">Old Price ($)</label>
                <input 
                  onChange={(e)=>setOldPrice(e.target.value)} 
                  value={oldPrice} 
                  type='number' 
                  placeholder='39.99' 
                  className="w-full px-3 sm:px-4 py-2 sm:py-2.5 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                />
              </div>

              <div>
                <label className="block text-xs sm:text-sm font-medium text-gray-700 mb-1 sm:mb-2">Discount (%)</label>
                <input 
                  onChange={(e)=>setDiscount(e.target.value)} 
                  value={discount} 
                  type='number' 
                  placeholder='25' 
                  className="w-full px-3 sm:px-4 py-2 sm:py-2.5 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                />
              </div>
            </div>
          </div>

          {/* Sizes and Size Chart */}
          <div className="bg-white rounded-xl shadow-sm p-4 sm:p-6">
            <h2 className="text-base sm:text-lg font-semibold text-gray-900 mb-3 sm:mb-4">Sizes & Size Chart</h2>
            
            <div className="mb-4 sm:mb-6">
              <label className="block text-xs sm:text-sm font-medium text-gray-700 mb-2 sm:mb-3">Available Sizes</label>
              <div className="flex flex-wrap gap-2 sm:gap-3">
                {['S', 'M', 'L', 'XL', 'XXL'].map((size) => (
                  <button
                    key={size}
                    type="button"
                    onClick={() => setSizes(prev => 
                      prev.includes(size) 
                        ? prev.filter(item => item !== size) 
                        : [...prev, size]
                    )}
                    className={`px-3 sm:px-4 py-1.5 sm:py-2 text-xs sm:text-sm rounded-lg font-medium transition-all ${
                      sizes.includes(size) 
                        ? 'bg-blue-600 text-white shadow-md scale-105' 
                        : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                    }`}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-xs sm:text-sm font-medium text-gray-700 mb-2 sm:mb-3">Size Chart Images</label>
              <div className="grid grid-cols-2 gap-2 sm:gap-4">
                {[1, 2].map((num) => {
                  const imageState = eval(`sizeimage${num}`);
                  const setImage = eval(`setSizeimage${num}`);
                  return (
                    <label key={num} htmlFor={`sizeimage${num}`} className="cursor-pointer group">
                      <div className="relative aspect-video rounded-lg border-2 border-dashed border-gray-300 hover:border-blue-400 transition-colors overflow-hidden bg-gray-50">
                        <img 
                          className="w-full h-full object-cover" 
                          src={!imageState ? assets.upload_area : URL.createObjectURL(imageState)}
                          alt={`Size Chart ${num}`}
                        />
                        <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-10 transition-all flex items-center justify-center">
                          <span className="text-white opacity-0 group-hover:opacity-100 text-xs font-medium bg-black bg-opacity-50 px-2 py-1 rounded">
                            {imageState ? 'Change' : 'Upload'}
                          </span>
                        </div>
                      </div>
                      <input type='file' id={`sizeimage${num}`} hidden onChange={(e)=>setImage(e.target.files[0])}/>
                    </label>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Bestseller Option */}
          <div className="bg-white rounded-xl shadow-sm p-4 sm:p-6">
            <label className="flex items-center space-x-3 cursor-pointer">
              <input 
                onChange={() => setBestseller(prev => !prev)} 
                checked={bestseller} 
                type='checkbox' 
                id='bestseller'
                className="w-4 h-4 sm:w-5 sm:h-5 text-blue-600 rounded border-gray-300 focus:ring-blue-500"
              />
              <span className="text-xs sm:text-sm font-medium text-gray-700">Mark as bestseller</span>
            </label>
          </div>

          {/* Submit Button */}
          <div className="flex justify-end">
            <button 
              type='submit' 
              disabled={isSubmitting}
              className={`w-full sm:w-auto px-6 sm:px-8 py-2 sm:py-3 text-white text-sm sm:text-base font-medium rounded-lg shadow-sm transition-all transform focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 flex items-center justify-center gap-2 ${
                isSubmitting 
                  ? 'bg-blue-400 cursor-not-allowed' 
                  : 'bg-blue-600 hover:bg-blue-700 hover:scale-105'
              }`}
            >
              {isSubmitting && (
                <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></span>
              )}
              {isSubmitting ? 'Adding Product...' : 'Add Product'}
            </button>
          </div>
        </form>
      </div>

      {/* Add custom animation */}
      <style jsx>{`
        @keyframes fade-in {
          from {
            opacity: 0;
            transform: scale(0.95);
          }
          to {
            opacity: 1;
            transform: scale(1);
          }
        }
        .animate-fade-in {
          animation: fade-in 0.3s ease-out;
        }
      `}</style>
    </div>
  )
}

export default Add