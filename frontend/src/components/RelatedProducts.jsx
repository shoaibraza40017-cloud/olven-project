import React, { useContext, useEffect, useState } from 'react'
import { ShopContext } from '../context/ShopContext'
import Title from './Title';
import ProductItem from './ProductItem';

const RelatedProducts = ({category,subCategory,topwearCategory}) => {

  const {products}=useContext(ShopContext);
  const [related,setRelated]=useState([]);

  useEffect(()=>{
    if(products.length > 0){
        const productsCopy = products.filter((item) => {
          const sameCategory = category && item.category === category;
          const sameSubCategory = subCategory && item.subCategory === subCategory;
          const sameTopwear = topwearCategory && item.topwearCategory === topwearCategory;
          return sameCategory || sameSubCategory || sameTopwear;
        });
        setRelated(productsCopy.slice(0, 8));
    }
  }, [products, category, subCategory, topwearCategory])

  return (
    <div className=' mt-7 mb-12'>
        <div className=' text-2xl md:text-3xl py-2 px-4'>
          <Title text1={"SIMILAR"} text2={"PRODUCTS"}/>
        </div>

        <div className=' grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-1'>
            {
              related.map((item,index)=>(
                <ProductItem key={index} id={item._id} image={item.image} name={item.name} price={item.price} discount={item.discount} oldPrice={item.oldPrice}/>
              ))
            }
        </div>
    </div>
  )
}

export default RelatedProducts