import React, { useContext, useEffect, useState } from 'react'
import { ShopContext } from '../context/ShopContext'
import { assets } from '../assets/assets'
import Title from '../components/Title'
import ProductItem from '../components/ProductItem'

const Collection = () => {

  const [filterProducts,setFilterProducts]=useState([])
  const {products,search,showSearch} =useContext(ShopContext)
  const [showFilter,setShowFilter]=useState(false)
  const[category,setCategory]=useState([])
  const[subCategory,setSubCategory]=useState([])
  const[sortType,setSortType]=useState('relavant')

  const [organicNonorganic,setOrganicNonorganic]=useState([])
  const [topwearCategory,setTopwearCategory]=useState([])
  const [bottomwearCategory,setBottomwearCategory]=useState([])
  const [color,setColor]=useState([])

  const toggleCategory=(e)=>{
    if(category.includes(e.target.value)){
        setCategory(prev=>prev.filter(item=>item!==e.target.value))
    }else{
      setCategory(prev=>[...prev,e.target.value])
    }
  }

  const toggleSubCategory=(e)=>{
    if(subCategory.includes(e.target.value)){
        setSubCategory(prev=>prev.filter(item=>item!==e.target.value))
    }else{
        setSubCategory(prev=>[...prev,e.target.value])
    }
  }

  const togglesetOrganicNonorganic=(e)=>{
    if(organicNonorganic.includes(e.target.value)){
       setOrganicNonorganic(prev=>prev.filter(item=>item!==e.target.value))
    }else{
       setOrganicNonorganic(prev=>[...prev,e.target.value])
    }
  }

  const togglesetTopwearCategory=(e)=>{
    if(topwearCategory.includes(e.target.value)){
       setTopwearCategory(prev=>prev.filter(item=>item!==e.target.value))
    }else{
       setTopwearCategory(prev=>[...prev,e.target.value])
    }
  }
  const togglesetBottomwearCategory=(e)=>{
    if(bottomwearCategory.includes(e.target.value)){
       setBottomwearCategory(prev=>prev.filter(item=>item!==e.target.value))
    }else{
       setBottomwearCategory(prev=>[...prev,e.target.value])
    }
  }

  const togglesetColor=(e)=>{
    if(color.includes(e.target.value)){
       setColor(prev=>prev.filter(item=>item!==e.target.value))
    }else{
       setColor(prev=>[...prev,e.target.value])
    }
  }

  const applyFilter=()=>{
    // let productsCopy=products.slice()
    let productsCopy = products.filter(item => item.accessories === "Clothing");
if (showSearch && search) {
  const normalize = (str) => str.toLowerCase().replace(/[-_]/g, ' ').replace(/\s+/g, ' ').trim();

  const searchInput = normalize(search);
  const searchWords = searchInput.split(' ').map(word => word.endsWith('s') ? word.slice(0, -1) : word); // singular form

  productsCopy = productsCopy.filter((item) => {
    const searchableText = normalize([
      // item.name,
      item.secondaryName,
      item.color,
      item.accessories,
      item.description,
      item.topwearCategory,
      item.bottomwearCategory,
      item.organicNonorganic,
      item.subCategory
    ].filter(Boolean).join(' '));

    const searchableWords = searchableText.split(' ').map(word => word.endsWith('s') ? word.slice(0, -1) : word);

    const isTShirt = searchableWords.includes('t') && searchableWords.includes('shirt');
    const isShirtOnly = searchableWords.includes('shirt') && !isTShirt;

    // Case: search is like "shirt" or "white shirt" → exclude t-shirts
    if (searchWords.includes('shirt') && !searchWords.includes('t')) {
      if (!isShirtOnly) return false;
    }

    // Ensure all keywords are present (in any order)
    return searchWords.every(word => searchableWords.includes(word));
  });
}


    
    if(category.length>0){
      productsCopy=productsCopy.filter(item=>category.includes(item.category))
    }
    if(subCategory.length>0){
      productsCopy=productsCopy.filter(item=>subCategory.includes(item.subCategory))
    }
    if(organicNonorganic.length>0){
      productsCopy=productsCopy.filter(item=>organicNonorganic.includes(item.organicNonorganic))
    }
    if(topwearCategory.length>0){
      productsCopy=productsCopy.filter(item=>topwearCategory.includes(item.topwearCategory))
    }
    if(bottomwearCategory.length>0){
      productsCopy=productsCopy.filter(item=>bottomwearCategory.includes(item.bottomwearCategory))
    }
    if(color.length>0){
      productsCopy=productsCopy.filter(item=>color.includes(item.color))
    }
    setFilterProducts(productsCopy)
  }

  const sortProduct=()=>{
    let fpCopy=filterProducts.slice()
    switch(sortType){
      case 'low-high':
        setFilterProducts(fpCopy.sort((a,b)=>(a.price-b.price)))
        break;
      case 'high-low':
        setFilterProducts(fpCopy.sort((a,b)=>(b.price-a.price)))
        break;
      default:
        applyFilter();
        break;
    }
  }


  useEffect(()=>{
      applyFilter();
  },[category,subCategory,organicNonorganic,topwearCategory,bottomwearCategory,color,search,showSearch,products])

  useEffect(()=>{
    sortProduct();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  },[sortType])
  


  return (
    <div className='px-0 sm:px-[5vw] md:px-[7vw] lg:px-[8vw] flex flex-col sm:flex-row gap-1 sm:gap-10 pt-2 md:pt-8 border-t'>

      {/* left side filter */}
      <div className=' min-w-60 px-4'>
          <p onClick={()=>setShowFilter(!showFilter)} className=' my-2 text-xl flex items-center cursor-pointer gap-2'>FILTERS
            <img className={`h-3 sm:hidden ${showFilter?'rotate-90':''}`} src={assets.dropdown_icon}/>
            <span onClick={()=>setShowFilter(showFilter)} className='flex sm:hidden text-xs text-white bg-black py-1 px-3'>Apply</span>
          </p>
          {/* Category filert */}
          {/* <div className={`border border-gray-300 pl-5 py-3 my-5 ${showFilter?'':'hidden'} sm:block`} >
              <p className=' mb-3 text-sm font-medium'>Categories</p>
              <div className=' flex flex-col gap-2 text-sm font-light text-gray-700'>
                  <p className=' flex gap-2'>
                    <input type='checkbox' className=' w-3' value={'Men'} onChange={toggleCategory}/>Men
                  </p>
                  <p className=' flex gap-2'>
                    <input type='checkbox' className=' w-3' value={'Women'} onChange={toggleCategory}/>Women
                  </p>
                  <p className=' flex gap-2'>
                    <input type='checkbox' className=' w-3' value={'Kids'} onChange={toggleCategory}/>Kids
                  </p>
              </div>
          </div> */}


          {/* Color filert */}
          <div className={`border border-gray-300 pl-5 py-3 my-5 ${showFilter?'':'hidden'} sm:block`} >
              <p className=' mb-3 text-sm font-medium'>Choose Color</p>
              <div className=' flex flex-col gap-2 text-sm font-light text-gray-700'>
                  <p className=' flex gap-2'>
                    <input type='checkbox' className=' w-3 ' value={'Red'} onChange={togglesetColor}/>Red
                  </p>
                  <p className=' flex gap-2'>
                    <input type='checkbox' className=' w-3' value={'Green'} onChange={togglesetColor}/>Green
                  </p>
                  <p className=' flex gap-2'>
                    <input type='checkbox' className=' w-3' value={'Pink'} onChange={togglesetColor}/>Pink
                  </p>
                  <p className=' flex gap-2'>
                    <input type='checkbox' className=' w-3' value={'Yellow'} onChange={togglesetColor}/>Yellow
                  </p>
                  <p className=' flex gap-2'>
                    <input type='checkbox' className=' w-3' value={'Black'} onChange={togglesetColor}/>Black
                  </p>
                  <p className=' flex gap-2'>
                    <input type='checkbox' className=' w-3' value={'Silver'} onChange={togglesetColor}/>Silver
                  </p>
                  <p className=' flex gap-2'>
                    <input type='checkbox' className=' w-3' value={'White'} onChange={togglesetColor}/>White
                  </p>
                  <p className=' flex gap-2'>
                    <input type='checkbox' className=' w-3' value={'Golden'} onChange={togglesetColor}/>Golden
                  </p>
                  <p className=' flex gap-2'>
                    <input type='checkbox' className=' w-3' value={'Blue'} onChange={togglesetColor}/>Blue
                  </p>
              </div>
          </div>

        {/* subcategory */}
          <div className={`border border-gray-300 pl-5 py-3 my-5 ${showFilter?'':'hidden'} sm:block`}>
          <p className=' mb-3 text-sm uppercase font-medium'>Categories</p>
            <div>
                <p className=' mb-2 text-sm font-medium'>Organic</p>
                <div className=' flex flex-col gap-2 text-sm font-light text-gray-700 ml-5'>
                <p className=' flex gap-2'>
                    <input type='checkbox' className=' w-3' value={'OrganicCotton'} onChange={togglesetOrganicNonorganic} />OrganicCotton
                  </p>
                  <p className=' flex gap-2'>
                    <input type='checkbox' className=' w-3' value={'BambooFabric'} onChange={togglesetOrganicNonorganic}/>BambooFabric
                  </p>
                  <p className=' flex gap-2'>
                    <input type='checkbox' className=' w-3' value={'WoolSweaters'} onChange={togglesetOrganicNonorganic}/>WoolSweaters 
                  </p>
                </div>
            </div>

            <div className=' mt-3'>
              <p className=' mb-2 text-sm font-medium'>Non-Organic</p>
                  <div className=' flex flex-col gap-2 text-sm font-light text-gray-700 ml-5'>
                  <p className=' flex gap-2'>
                      <input type='checkbox' className=' w-3' value={'Polyester'} onChange={togglesetOrganicNonorganic}/>Polyester
                    </p>
                    <p className=' flex gap-2'>
                      <input type='checkbox' className=' w-3' value={'Nylon'} onChange={togglesetOrganicNonorganic}/>Nylon
                    </p>
                    <p className=' flex gap-2'>
                      <input type='checkbox' className=' w-3' value={'Rayon'} onChange={togglesetOrganicNonorganic}/>Rayon
                    </p>
                  </div>
            </div>
          </div>

          {/* subcategory filer */}
          <div className={`border border-gray-300 pl-5 py-3 mt-6 ${showFilter?'':'hidden'} sm:block`} >
              <p className=' mb-3 text-sm font-medium'>TYPE</p>
              <div className=' flex flex-col gap-2 text-sm font-light text-gray-700'>
                  <p className=' flex gap-2'>
                    <input type='checkbox' className=' w-3' value={'Topwear'} onChange={toggleSubCategory}/>Topwear
                  </p>
                  <p className=' flex gap-2'>
                    <input type='checkbox' className=' w-3' value={'Bottomwear'} onChange={toggleSubCategory}/>Bottomwear
                  </p>
                  <p className=' flex gap-2'>
                    <input type='checkbox' className=' w-3' value={'Winterwear'} onChange={toggleSubCategory}/>Winterwear 
                  </p>
              </div>
          </div>


        {/* TopWear-bottom wear */}
        <div className={`border border-gray-300 pl-5 py-3 mt-6 ${showFilter?'':'hidden'} sm:block`} >
              <p className=' mb-3 text-sm font-medium'>TYPE-TOPWEAR</p>
              <div className=' flex flex-col gap-2 text-sm font-light text-gray-700'>
                  <p className=' flex gap-2'>
                    <input type='checkbox' className=' w-3' value={'T-Shirt'} onChange={togglesetTopwearCategory}/>T-shirt
                  </p>
                  <p className=' flex gap-2'>
                    <input type='checkbox' className=' w-3' value={'Shirt'} onChange={togglesetTopwearCategory}/>Shirt
                  </p>
                  <p className=' flex gap-2'>
                    <input type='checkbox' className=' w-3' value={'Polo'} onChange={togglesetTopwearCategory}/>Polo 
                  </p>
                  <p className=' flex gap-2'>
                    <input type='checkbox' className=' w-3' value={'Denim'} onChange={togglesetTopwearCategory}/>Denim 
                  </p>
              </div>
          </div>

        <div className={`border border-gray-300 pl-5 py-3 mt-6 ${showFilter?'':'hidden'} sm:block`} >
              <p className=' mb-3 text-sm font-medium'>TYPE-BOTTOMWEAR</p>
              <div className=' flex flex-col gap-2 text-sm font-light text-gray-700'>
                  <p className=' flex gap-2'>
                    <input type='checkbox' className=' w-3' value={'Jeans'} onChange={togglesetBottomwearCategory}/>Jeans
                  </p>
                  <p className=' flex gap-2'>
                    <input type='checkbox' className=' w-3' value={'Trousers'} onChange={togglesetBottomwearCategory}/>Trousers
                  </p>
                  <p className=' flex gap-2'>
                    <input type='checkbox' className=' w-3' value={'Cargo'} onChange={togglesetBottomwearCategory}/>Cargo 
                  </p>
                  <p className=' flex gap-2'>
                    <input type='checkbox' className=' w-3' value={'Staright'} onChange={togglesetBottomwearCategory}/>Staright 
                  </p>
              </div>
          </div>

      </div>

      {/* right side */}
      <div className=' flex-1 '>

          <div className=' flex justify-between text-sm sm:text-2xl mb-4 px-4'>
              <Title text1={"ALL"} text2={"COLLECTIONS"}/>
              {/* Sort */}
              <select onChange={(e)=>setSortType(e.target.value)} className=' border-2 border-gray-300 text-sm'>
                <option value="relavant">Sort By: Relavant</option>
                <option value="low-high">Sort By: Low-High</option>
                <option value="high-low">Sort By: High-Low</option>
              </select>
          </div>

          {/* map products */}
          <div className=' grid rounded-sm grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-1'>
            {
              filterProducts.map((item,index)=>(
                <ProductItem key={index} id={item._id} image={item.image} name={item.name} price={item.price} discount={item.discount} oldPrice={item.oldPrice}/>
              ))
            }
             {filterProducts.length === 0 && (
              <p className="text-center text-gray-600 col-span-full w-full">No products match the selected filters.</p>
            )}
          </div>

      </div>
    
    </div>
  )
}

export default Collection


