import React, { useContext, useEffect } from 'react'
import Title from '../components/Title'
import { ShopContext } from '../context/ShopContext'
import { Link } from 'react-router-dom'
import WishListProductItem from '../components/WishListProductItem'

const Wishlist = () => {
  const { wishlistItems, products, getUserWishlist, token } = useContext(ShopContext)

  useEffect(() => {
    if (token) {
      getUserWishlist(token)
    }
  }, [token])

  const filteredProducts = products.filter(product => wishlistItems.includes(product._id))

  return (
    <div className='sm:px-[5vw] md:px-[7vw] lg:px-[8vw] border-t pt-10'>
      <div className='text-2xl mb-3 px-2'>
        <Title text1={"YOUR"} text2={"WISH LIST"} />
      </div>

      {
         filteredProducts.length > 0 ? 
         <div className='grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-1'>
           {filteredProducts.map((product) => (
             <WishListProductItem
               key={product._id}
               id={product._id}
               image={product.image}
               name={product.name}
               price={product.price}
               discount={product.discount || 0}
               oldPrice={product.oldPrice || 0}
             />
           ))}
         </div>
         : <p className=' px-2'>No products in Wishlist  <span><Link to='/collection'><button className=' bg-black text-white ml-4 py-2 px-6 text-sm'>Add products</button></Link></span></p>
       }
    </div>
  )
}

export default Wishlist
