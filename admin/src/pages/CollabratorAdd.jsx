import React, { useState } from 'react'
import { assets } from '../assets/assets.js'
import axios from 'axios'
import { backendUrl } from '../App'
import { toast } from 'react-toastify'

const Add = ({token}) => {

  const [image1,setImage1]=useState(false)
  const [image2,setImage2]=useState(false)
  const [image3,setImage3]=useState(false)
  const [image4,setImage4]=useState(false)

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


  const onSubmitHandler = async(e)=>{
    try {
        e.preventDefault()
        
          const formData = new FormData()
          formData.append("name",name)
          formData.append("secondaryName",secondaryName)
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

          sizeimage1 && formData.append("sizeimage1",sizeimage1)
          sizeimage2 && formData.append("sizeimage2",sizeimage2)


          const response = await axios.post(backendUrl+'/api/product/add',formData,{headers:{token}})
          if(response.data.success){
            toast.success(response.data.message)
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
            setSizeimage1('')
            setSizeimage2('')
          }else{
            toast.error(response.data.message)
          }
          // console.log(response.data)

      } catch (error) {
          console.log(error)
          toast.error(error.message)
      }
  }

  return (
    <div>
      <form onSubmit={onSubmitHandler} className=' flex flex-col w-full items-start gap-3'>
        <div>
          <p className=' mb-2'>Upload Image</p>
          <div className=' flex gap-2'>
             <label htmlFor='image1'>
                 <img className=' w-20' src={!image1 ? assets.upload_area : URL.createObjectURL(image1)}/>
                 <input type='file' id='image1' hidden onChange={(e)=>setImage1(e.target.files[0])}/>
             </label>
             <label htmlFor='image2'>
                 <img className=' w-20' src={!image2 ? assets.upload_area : URL.createObjectURL(image2)}/>
                 <input type='file' id='image2' hidden onChange={(e)=>setImage2(e.target.files[0])}/>
             </label>
             <label htmlFor='image3'>
                 <img className=' w-20' src={!image3 ? assets.upload_area : URL.createObjectURL(image3)}/>
                 <input type='file' id='image3' hidden onChange={(e)=>setImage3(e.target.files[0])}/>
             </label>
             <label htmlFor='image4'>
                 <img className=' w-20' src={!image4 ? assets.upload_area : URL.createObjectURL(image4)}/>
                 <input type='file' id='image4' hidden onChange={(e)=>setImage4(e.target.files[0])}/>
             </label>
          </div>
        </div>

        <div className=' flex gap-5 items-center justify-center'>
          <div className=' w-full text-sm'>
             <p className=' mb-1'>Product Name</p>
             <input onChange={(e)=>setName(e.target.value)} value={name} type='text' placeholder='Type here' required className=' w-full max-w-[500px] py-2 px-3'/>
          </div>
          <div className=' w-full text-sm'>
             <p className=' mb-1'>Product SecondaryName-Add Same Name for same specification for different color</p>
             <input onChange={(e)=>setSecondaryName(e.target.value)} value={secondaryName} type='text' placeholder='Type here' required className=' w-full max-w-[500px] py-2 px-3'/>
          </div>
        </div>

        <div className=' w-full text-sm'>
          <p className=' mb-1'>Product Description</p>
          <textarea onChange={(e)=>setDescription(e.target.value)} value={description} type='text' placeholder='Write Description' required className=' w-full max-w-[500px] py-2 px-3'/>
        </div>

{/* select accesories or cloths */}
        <div className=' flex flex-col sm:flex-row gap-2 w-full sm:gap-8 text-sm'>
          <div>
            <p className=' mb-1'>Type of Inventory </p>
            <select onChange={(e)=>setAaccessories(e.target.value)} className=' w-full px-3 py-2'>
              <option value="NotSelected">Please Select</option>
              <option value="Accessories">Accessories</option>
              <option value="Clothing">Clothing</option>
            </select>
          </div>     
          <div>
               <p className='mb-1'>Quantity</p>
               <input
                type="text"
                onChange={(e) => setAvailableQuantity(e.target.value)}
                className='w-full px-3 py-2'
                placeholder='Enter Quantity Available'
           />
         </div>
         <div>
            <p className=' mb-1'>Cloth Color</p>
            <select onChange={(e)=>setColor(e.target.value)} className=' w-full px-3 py-2'>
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
            </select>
          </div>
     
        </div>

        <hr className=' bg-black w-[50%] border-2' />

{/* Cloths Category */}
        <div className=' flex flex-col sm:flex-row gap-2 w-full sm:gap-8 mt-6 text-sm'>
          <div>
            <p className=' mb-1'>Cloths Category</p>
            <select onChange={(e)=>setCategory(e.target.value)} className=' w-full px-3 py-2'>
              <option value="NotSelected">Please Select</option>
              <option value="Men">Men</option>
              <option value="Women">Women</option>
              <option value="Kids">Kids</option>
            </select>
          </div>

          <div>
            <p className=' mb-1'>Cloths SubCategory</p>
            <select onChange={(e)=>setSubCategory(e.target.value)} className=' w-full px-3 py-2'>
              <option value="NotSelected">Please Select</option>
              <option value="Topwear">Topwear</option>
              <option value="Bottomwear">Bottomwear</option>
              <option value="Winterwear">Winterwear</option>
            </select>
          </div>

          <div>
            <p className=' mb-1'>Cloths SubCategory-TopWear</p>
            <select  onChange={(e)=>setTopwearCategory(e.target.value)}  className=' w-full px-3 py-2'>
              <option value="NotSelected">Please Select</option>
              <option value="T-Shirt">T-Shirt</option>
              <option value="Shirt">Shirt</option>
              <option value="Polo">Polo</option>
              <option value="Denim">Denim</option>
            </select>
          </div>

          <div>
            <p className=' mb-1'>Cloths SubCategory-BottomWear</p>
            <select onChange={(e)=>setBottomwearCategory(e.target.value)} className=' w-full px-3 py-2'>
              <option value="NotSelected">Please Select</option>
              <option value="Jeans">Jeans</option>
              <option value="Trousers">Trousers</option>
              <option value="Cargo">Cargo</option>
              <option value="Staright">Staright</option>
            </select>
          </div>

        
          <div>
            <p className=' mb-1'>Cloths Organic/Non-Organic</p>
            <select onChange={(e)=>setOrganicNonorganic(e.target.value)} className=' w-full px-3 py-2'>
              <option value="NotSelected">Please Select</option>
              <option value="OrganicCotton">OrganicCotton</option>
              <option value="BambooFabric">BambooFabric </option>
              <option value="WoolSweaters">WoolSweaters</option>
              <option value="Polyester">Polyester</option>
              <option value="Nylon">Nylon</option>
              <option value="Rayon">Rayon</option>
            </select>
          </div>

          

        </div>



        {/*  for accesories */}
        <div className=' flex flex-col sm:flex-row gap-2 w-full sm:gap-8 mt-6 text-sm'>
      
          <div>
            <p className=' mb-1'>Accessories Category</p>
            <select onChange={(e)=>setAccessoriesCategory(e.target.value)} className=' w-full px-3 py-2'>
              <option value="NotSelected">Please Select</option>
              <option value="accesories-Men">Men</option>
              <option value="accesories-Women">Women</option>
              <option value="accesories-Kids">Kids</option>
            </select>
          </div>

          <div>
            <p className=' mb-1'>Accessories SubCategory</p>
            <select onChange={(e)=>setAccessoriessubCategory(e.target.value)} className=' w-full px-3 py-2'>
              <option value="NotSelected">Please Select</option>
              <option value="Bag">Bag</option>
              <option value="Shoes">Shoes</option>
              <option value="Wallets">Wallets</option>
              <option value="Earrings">Earrings</option>
            </select>
          </div>

        
        </div>


        {/* Product prices*/}
        <div className=' flex flex-col sm:flex-row gap-2 w-full sm:gap-8 mt-5 text-sm'>
          

          <div>
            <p className=' mb-1'>Product Price</p>
            <input onChange={(e)=>setPrice(e.target.value)} value={price} type='Number' placeholder='25' className=' w-full px-3 py-2 sm:w-[120px]'/>
          </div>

          <div>
            <p className=' mb-1'>Product OldPrice</p>
            <input onChange={(e)=>setOldPrice(e.target.value)} value={oldPrice} type='Number' placeholder='25' className=' w-full px-3 py-2 sm:w-[120px]'/>
          </div>

          <div>
            <p className=' mb-1'>Product Discount</p>
            <input onChange={(e)=>setDiscount(e.target.value)} value={discount} type='Number' placeholder='25' className=' w-full px-3 py-2 sm:w-[120px]'/>
          </div>
        </div>




        <div className=''>
          <p className=' mb-1'>Product Sizes</p>
          <div className=' flex gap-3'>
            <div onClick={()=>setSizes(prev=>prev.includes("S")? prev.filter(item=>item!== "S") : [...prev,"S"])}>
              <p className={` ${sizes.includes("S") ? "bg-pink-100" : "bg-slate-200" } px-3 py-1 cursor-pointer`}  >S</p>
            </div>
            <div onClick={()=>setSizes(prev=>prev.includes("M")? prev.filter(item=>item!== "M") : [...prev,"M"])}>
              <p className={` ${sizes.includes("M") ? "bg-pink-100" : "bg-slate-200" } px-3 py-1 cursor-pointer`}>M</p>
            </div>
            <div onClick={()=>setSizes(prev=>prev.includes("L")? prev.filter(item=>item!== "L") : [...prev,"L"])}>
              <p className={` ${sizes.includes("L") ? "bg-pink-100" : "bg-slate-200" } px-3 py-1 cursor-pointer`}>L</p>
            </div>
            <div onClick={()=>setSizes(prev=>prev.includes("XL")? prev.filter(item=>item!== "XL") : [...prev,"XL"])}>
              <p className={` ${sizes.includes("XL") ? "bg-pink-100" : "bg-slate-200" } px-3 py-1 cursor-pointer`}>XL</p>
            </div>
            <div onClick={()=>setSizes(prev=>prev.includes("XXL")? prev.filter(item=>item!== "XXL") : [...prev,"XXL"])}>
              <p className={` ${sizes.includes("XXL") ? "bg-pink-100" : "bg-slate-200" } px-3 py-1 cursor-pointer`}>XXL</p>
            </div>
          </div>

          
{/* Size Chart Images */}
       <div className=' mt-8'>
          <p className=' mb-2'>Upload Size Chart Image</p>
          <div className=' flex gap-2'>
             <label htmlFor='sizeimage1'>
                 <img className=' w-20' src={!sizeimage1 ? assets.upload_area : URL.createObjectURL(sizeimage1)}/>
                 <input type='file' id='sizeimage1' hidden onChange={(e)=>setSizeimage1(e.target.files[0])}/>
             </label>
             <label htmlFor='sizeimage2'>
                 <img className=' w-20' src={!sizeimage2 ? assets.upload_area : URL.createObjectURL(sizeimage2)}/>
                 <input type='file' id='sizeimage2' hidden onChange={(e)=>setSizeimage2(e.target.files[0])}/>
             </label>
             
          </div>
        </div>
      
            
        </div>

        <div className=' flex gap-2 mt-2'>
          <input onChange={()=>setBestseller(prev=>!prev)} checked={bestseller} type='checkbox' id='bestseller'/>
          <label className=' cursor-pointer' htmlFor='bestseller'>Add to bestseller</label>
        </div>

        <button type='submit' className=' w-28 py-2 mt-4 bg-black text-white'>ADD</button>

      </form>
    </div>
  )
}

export default Add