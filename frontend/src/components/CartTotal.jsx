// import React, { useContext } from 'react'
// import { ShopContext } from '../context/ShopContext'
// import Title from './Title'

// const CartTotal = () => {

//   const {currency,delivery_fee,getCartAmount} =useContext(ShopContext)

//   return (
//     <div className=' w-full '>
//       <div className=' text-2xl '>
//           <Title text1={"CART"} text2={"TOTAL"}/>
//       </div>

//       <div className=' flex flex-col gap-2 mt-2 text-sm'>
//         <div className=' flex justify-between'>
//            <p>SubTotal</p>
//            <p>{currency} {getCartAmount()}.00</p>
//         </div>
//         <hr/>

//         <div className=' flex justify-between'>
//           <p>Shipping Fee</p>
//           <p>{currency} {delivery_fee}.00</p>
//         </div>
//         <hr/>

//         <div className=' flex justify-between'>
//           <b>Total</b>
//           <b>{currency} {getCartAmount()===0?0: getCartAmount()+delivery_fee}.00</b>
//         </div>

//       </div>
    
//     </div>
//   )
// }

// export default CartTotal

import React, { useContext } from 'react'
import { ShopContext } from '../context/ShopContext'
import Title from './Title'
 
const CartTotal = () => {
  const { currency, delivery_fee, getCartAmount, appliedCoupon } = useContext(ShopContext)
 
  const subTotal = getCartAmount();
  const discount = appliedCoupon ? Math.round((appliedCoupon.discount / 100) * subTotal) : 0;
  const total = subTotal === 0 ? 0 : subTotal + delivery_fee - discount;
 
  return (
    <div className='w-full'>
      <div className='text-2xl'>
        <Title text1={"CART"} text2={"TOTAL"} />
      </div>
 
      <div className='flex flex-col gap-2 mt-2 text-sm'>
        <div className='flex justify-between'>
          <p>SubTotal</p>
          <p>{currency} {subTotal}.00</p>
        </div>
        <hr />
 
        {appliedCoupon && (
          <>
            <div className='flex justify-between'>
              <p>Discount ({appliedCoupon.code})</p>
              <p>- {currency}{discount}.00</p>
            </div>
            <hr />
          </>
        )}
 
        <div className='flex justify-between'>
          <p>Shipping Fee</p>
          <p>{currency} {delivery_fee}.00</p>
        </div>
        <hr />
 
        <div className='flex justify-between'>
          <b>Total</b>
          <b>{currency} {total}.00</b>
        </div>
      </div>
    </div>
  )
}
 
export default CartTotal
 
 