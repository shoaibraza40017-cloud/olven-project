import React, { useContext, useEffect, useState } from 'react'
import { ShopContext } from '../context/ShopContext'
import Title from './Title';
import ProductItem from './ProductItem';

const BestSeller = () => {

  const [bestSeller,setBestSeller]=useState([])
  const {products}=useContext(ShopContext);

  useEffect(()=>{
    const bestProduct=products.filter((item)=>(item.bestseller))
    setBestSeller(bestProduct.slice(0,10))
  },[products])
  return (
    <div className=' my-10  sm:px-[5vw] md:px-[7vw] lg:px-[8vw]'>
       
        <div className=' pl-2 text-xl md:text-2xl xl:text-3xl' data-aos="fade-in">
                    <Title text1={"TOP BEST"} text2={"SELLERSS"} />
          </div>

        <div className='grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-1'>
            {
              bestSeller.map((item,index)=>(
                 <div key={item._id}
              data-aos="zoom-in"
              data-aos-delay={(index % 5) * 10}>
                <ProductItem key={index} id={item._id} image={item.image} name={item.name} price={item.price} discount={item.discount} oldPrice={item.oldPrice}/>
                </div>
              ))
            }
        </div>
    </div>
  )
}

export default BestSeller

