


// import React, { useContext, useState } from 'react'
// import Title from '../components/Title'
// import CartTotal from '../components/CartTotal'
// import { assets } from '../assets/assets'
// import { ShopContext } from '../context/ShopContext'
// import axios from 'axios'
// import { toast } from 'react-toastify'

// const PlaceOrder = () => {
    
//     const [method,setMethod]=useState('COD')
//     const {navigate, token,backendUrl,cartItems,setCartItems,getCartAmount,delivery_fee,products}=useContext(ShopContext)

//   const [formData,setFormData] = useState({
//     firstName:'',
//     lastName:'',
//     email:'',
//     street:'',
//     city:'',
//     state:'',
//     zipcode:'',
//     country:'',
//     phone:'',
// })

// const onChangeHandler = (event) =>{
//    const name = event.target.name 
//    const value = event.target.value 
//    setFormData(data => ({...data,[name]:value}))
// }

// const initPay =(order)=>{
//     const options={
//         key: import.meta.env.VITE_RAZORPAY_KEY_ID,
//         amount: order.amount,
//         currency: order.currency,
//         name: 'Order Payment',
//         description: 'Order Payment',
//         order_id:order.id,
//         receipt:order.receipt,
//         handler: async (response)=>{
//             console.log(response)
//             try {
//                 const {data} = await axios.post(backendUrl + '/api/order/verifyRazorpay',response, {headers:{token}})
//                 if (data.success){
//                     navigate('/orders')
//                     setCartItems({})
//                 }
//             } catch (error) {
//                 console.log(error)
//                 toast.error(error)
//             }
//         }
//     }
//     const rzp = new window.Razorpay(options)
//     rzp.open()
// }


//   const onSubmitHandler = async (event)=>{
//     event.preventDefault()

    
//     if (getCartAmount() === 0) {
//         toast.error("Your cart is empty. Please add items before placing an order.");
//         return;
//     }


//     try {
//         let orderItems = []
//         for(const items in cartItems){
//             for(const item in cartItems[items]){
//                 if(cartItems[items][item]>0){
//                     const itemInfo = structuredClone(products.find(product => product._id ===items))
//                     if(itemInfo){
//                         itemInfo.size = item
//                         itemInfo.quantity = cartItems[items][item]
//                         orderItems.push(itemInfo)

//                         console.log("below is itemInfo");
//                         console.log(itemInfo);
                        
                        
                        

//                     }
//                 }
//             }
//         }

//         // console.log(orderItems)

//         let orderData ={
//             address: formData,
//             items: orderItems,
//             amount: getCartAmount()+ delivery_fee,
//             // paymentMethod: method,
//         }
//         switch(method){
//             // api call for COD
//             case 'COD':
//                 const response = await axios.post(backendUrl+ '/api/order/place', orderData, {headers:{token}})
//                 // console.log(response.data)
//                 console.log("ORDER ITEMS BELOW ");
                
//                 console.log(orderItems);
                
//                 if(response.data.success){
//                     toast.success(response.data.success)
//                     setCartItems({})
//                     navigate('/orders')
//                 }
//                 else{
//                     toast.error(response.data.message)
//                 }
//                 break;

//             case 'razorpay':
//                 const responseRazorpay = await axios.post(backendUrl + '/api/order/razorpay',orderData, {headers:{token}})
//                 if(responseRazorpay.data.success){
//                     // console.log(responseRazorpay.data.order)  
//                     initPay(responseRazorpay.data.order)  
//                 }
               
//                 break;

//             default:
//                 break;
//         }
        
//     } catch (error) {
//         console.log(error)
//         toast.error(error.message)
//     }
//   }

//   return (
//     <form onSubmit={onSubmitHandler} className='px-4 sm:px-[5vw] md:px-[7vw] lg:px-[8vw] flex flex-col sm:flex-row justify-between gap-4 pt-5 sm:pt-14 min-h-[80vh] border-t'>

//         {/* left side */}
//         <div className=' flex flex-col gap-4 w-full md:max-w-[400px] lg::max-w-[500px] xl:max-w-[580px]'>
//             <div className=' text-xl sm:text-2xl my-3'>
//                 <Title text1={"DELIVERY"} text2={"INFORMATION"}/>
//             </div>
//             <div className=' flex gap-3'>
//                 <input type='text' onChange={onChangeHandler} name='firstName' value={formData.firstName} required placeholder=' Fisrt Name' className=' border border-gray-400 rounded py-1.5 px-3.5 w-full'/>
//                 <input type='text' onChange={onChangeHandler} name='lastName' value={formData.lastName} required placeholder=' Last Name' className=' border border-gray-400 rounded py-1.5 px-3.5 w-full'/>
//             </div>
//             <input type='email' onChange={onChangeHandler} name='email' value={formData.email} required placeholder='Email Address' className=' border border-gray-400 rounded py-1.5 px-3.5 w-full'/>
//             <input type='text' onChange={onChangeHandler} name='street' value={formData.street} required placeholder='Street' className=' border border-gray-400 rounded py-1.5 px-3.5 w-full'/>
//             <div className=' flex gap-3'>
//                 <input type='text' onChange={onChangeHandler} name='city' value={formData.city} required placeholder=' City' className=' border border-gray-400 rounded py-1.5 px-3.5 w-full'/>
//                 <input type='text' onChange={onChangeHandler} name='state' value={formData.state} required placeholder=' State' className=' border border-gray-400 rounded py-1.5 px-3.5 w-full'/>
//             </div>
//             <div className=' flex gap-3'>
//                 <input type='number' onChange={onChangeHandler} name='zipcode' value={formData.zipcode} required placeholder='Zipcode ' className=' border border-gray-400 rounded py-1.5 px-3.5 w-full'/>
//                 <input type='text' onChange={onChangeHandler} name='country' value={formData.country} required placeholder=' Country' className=' border border-gray-400 rounded py-1.5 px-3.5 w-full'/>
//             </div>
//             <input type='number' onChange={onChangeHandler} name='phone' value={formData.phone} required placeholder=' Phone Number' className=' border border-gray-400 rounded py-1.5 px-3.5 w-full'/>
//         </div>


//         {/* right side */}
//         <div className=' mt-8'>
//             <div className=' mt-8'>
//                 <CartTotal/>
//             </div>
//             <div className=' mt-12'>
//               <Title text1={"PAYMENT"} text2={"METHOD"}/>

//               {/* Payment method selectiom */}
//               <div className=' flex gap-3 flex-col lg:flex-row'>
//                   {/* <div onClick={()=>setMethod('stripe')} className=' flex items-center gap-3 border p-2 px-3 cursor-pointer'>
//                       <p className={`min-w-3.5 h-3.5 border rounded-full ${method==='stripe'?'bg-green-400':''}`}></p>
//                       <img src={assets.stripe_logo} className=' h-5 mx-4'/>
//                   </div> */}
//                   <div onClick={()=>setMethod('razorpay')} className=' flex items-center gap-3 border p-2 px-3 cursor-pointer'>
//                       <p className={`min-w-3.5 h-3.5 border rounded-full ${method==='razorpay'?'bg-green-400':''}`}></p>
//                       <img src={assets.razorpay_logo} className=' h-5 mx-4'/>
//                   </div>
//                   <div onClick={()=>setMethod('COD')} className=' flex items-center gap-3 border p-2 px-3 cursor-pointer'>
//                       <p className={`min-w-3.5 h-3.5 border rounded-full ${method==='COD'?'bg-green-400':''}`}></p>
//                       <p className=' text-sm text-gray-500 font-medium mx-4'>CASH ON DELIVERY</p>
//                   </div>
                  
//               </div>

//               <div className=' w-full text-end mt-8'>
//                   <button type='submit' className=' bg-black text-white uppercase px-10 md:px-6 lg:px-10 py-3 text-sm'>Place Order</button>
//               </div>
//             </div>
//         </div>


//     </form>
//   )
// }

// export default PlaceOrder



 
import React, { useContext, useState } from 'react'
import Title from '../components/Title'
import CartTotal from '../components/CartTotal'
import { assets } from '../assets/assets'
import { ShopContext } from '../context/ShopContext'
import axios from 'axios'
import { toast } from 'react-toastify'
 
const PlaceOrder = () => {
   
    const [method,setMethod]=useState('COD')
    const {navigate, token,backendUrl,cartItems,setCartItems,getCartAmount,delivery_fee,products,appliedCoupon }=useContext(ShopContext)
 
  const [formData,setFormData] = useState({
    firstName:'',
    lastName:'',
    email:'',
    street:'',
    city:'',
    state:'',
    zipcode:'',
    country:'',
    phone:'',
})
 
const onChangeHandler = (event) =>{
   const name = event.target.name
   const value = event.target.value
   setFormData(data => ({...data,[name]:value}))
}
 
const initPay =(order)=>{
    const options={
        key: import.meta.env.VITE_RAZORPAY_KEY_ID,
        amount: order.amount,
        currency: order.currency,
        name: 'Order Payment',
        description: 'Order Payment',
        order_id:order.id,
        receipt:order.receipt,
        handler: async (response)=>{
            console.log(response)
            try {
                const {data} = await axios.post(backendUrl + '/api/order/verifyRazorpay',response, {headers:{token}})
                if (data.success){
                    navigate('/orders')
                    setCartItems({})
                }
            } catch (error) {
                console.log(error)
                toast.error(error)
            }
        }
    }
    const rzp = new window.Razorpay(options)
    rzp.open()
}
 
 
  const onSubmitHandler = async (event)=>{
    event.preventDefault()
 
   
    if (getCartAmount() === 0) {
        toast.error("Your cart is empty. Please add items before placing an order.");
        return;
    }
 
 
    try {
        let orderItems = []
        for(const items in cartItems){
            for(const item in cartItems[items]){
                if(cartItems[items][item]>0){
                    const itemInfo = structuredClone(products.find(product => product._id ===items))
                    if(itemInfo){
                        itemInfo.size = item
                        itemInfo.quantity = cartItems[items][item]
                        orderItems.push(itemInfo)
 
                        console.log("below is itemInfo");
                        console.log(itemInfo);
                       
                       
                       
 
                    }
                }
            }
        }
 
        // console.log(orderItems)
 
        let finalAmount = getCartAmount() + delivery_fee;
if (appliedCoupon) {
  const discount = Math.round((appliedCoupon.discount / 100) * getCartAmount());
  finalAmount -= discount;
}
 
 
        let orderData ={
            address: formData,
            items: orderItems,
            amount: finalAmount,
            // paymentMethod: method,
        }
        switch(method){
            // api call for COD
            case 'COD':
                const response = await axios.post(backendUrl+ '/api/order/place', orderData, {headers:{token}})
                // console.log(response.data)
                console.log("ORDER ITEMS BELOW ");
               
                console.log(orderItems);
               
                if(response.data.success){
                    toast.success(response.data.success)
                    setCartItems({})
                    navigate('/orders')
                }
                else{
                    toast.error(response.data.message)
                }
                break;
 
            case 'razorpay':
                const responseRazorpay = await axios.post(backendUrl + '/api/order/razorpay',orderData, {headers:{token}})
                if(responseRazorpay.data.success){
                    // console.log(responseRazorpay.data.order)  
                    initPay(responseRazorpay.data.order)  
                }
               
                break;
 
            default:
                break;
        }
       
    } catch (error) {
        console.log(error)
        toast.error(error.message)
    }
  }
 
  return (
    <form onSubmit={onSubmitHandler} className='px-4 sm:px-[5vw] md:px-[7vw] lg:px-[8vw] flex flex-col sm:flex-row justify-between gap-4 pt-5 sm:pt-14 min-h-[80vh] border-t'>
 
        {/* left side */}
        <div className=' flex flex-col gap-4 w-full md:max-w-[400px] lg::max-w-[500px] xl:max-w-[580px]'>
            <div className=' text-xl sm:text-2xl my-3'>
                <Title text1={"DELIVERY"} text2={"INFORMATION"}/>
            </div>
            <div className=' flex gap-3'>
                <input type='text' onChange={onChangeHandler} name='firstName' value={formData.firstName} required placeholder=' Fisrt Name' className=' border border-gray-400 rounded py-1.5 px-3.5 w-full'/>
                <input type='text' onChange={onChangeHandler} name='lastName' value={formData.lastName} required placeholder=' Last Name' className=' border border-gray-400 rounded py-1.5 px-3.5 w-full'/>
            </div>
            <input type='email' onChange={onChangeHandler} name='email' value={formData.email} required placeholder='Email Address' className=' border border-gray-400 rounded py-1.5 px-3.5 w-full'/>
            <input type='text' onChange={onChangeHandler} name='street' value={formData.street} required placeholder='Street' className=' border border-gray-400 rounded py-1.5 px-3.5 w-full'/>
            <div className=' flex gap-3'>
                <input type='text' onChange={onChangeHandler} name='city' value={formData.city} required placeholder=' City' className=' border border-gray-400 rounded py-1.5 px-3.5 w-full'/>
                <input type='text' onChange={onChangeHandler} name='state' value={formData.state} required placeholder=' State' className=' border border-gray-400 rounded py-1.5 px-3.5 w-full'/>
            </div>
            <div className=' flex gap-3'>
                <input type='number' onChange={onChangeHandler} name='zipcode' value={formData.zipcode} required placeholder='Zipcode ' className=' border border-gray-400 rounded py-1.5 px-3.5 w-full'/>
                <input type='text' onChange={onChangeHandler} name='country' value={formData.country} required placeholder=' Country' className=' border border-gray-400 rounded py-1.5 px-3.5 w-full'/>
            </div>
            <input type='number' onChange={onChangeHandler} name='phone' value={formData.phone} required placeholder=' Phone Number' className=' border border-gray-400 rounded py-1.5 px-3.5 w-full'/>
        </div>
 
 
        {/* right side */}
        <div className=' mt-8'>
            <div className=' mt-8'>
                <CartTotal/>
            </div>
            <div className=' mt-12'>
              <Title text1={"PAYMENT"} text2={"METHOD"}/>
 
              {/* Payment method selectiom */}
              <div className=' flex gap-3 flex-col lg:flex-row'>
                  {/* <div onClick={()=>setMethod('stripe')} className=' flex items-center gap-3 border p-2 px-3 cursor-pointer'>
                      <p className={`min-w-3.5 h-3.5 border rounded-full ${method==='stripe'?'bg-green-400':''}`}></p>
                      <img src={assets.stripe_logo} className=' h-5 mx-4'/>
                  </div> */}
                  <div onClick={()=>setMethod('razorpay')} className=' flex items-center gap-3 border p-2 px-3 cursor-pointer'>
                      <p className={`min-w-3.5 h-3.5 border rounded-full ${method==='razorpay'?'bg-green-400':''}`}></p>
                      <img src={assets.razorpay_logo} className=' h-5 mx-4'/>
                  </div>
                  <div onClick={()=>setMethod('COD')} className=' flex items-center gap-3 border p-2 px-3 cursor-pointer'>
                      <p className={`min-w-3.5 h-3.5 border rounded-full ${method==='COD'?'bg-green-400':''}`}></p>
                      <p className=' text-sm text-gray-500 font-medium mx-4'>CASH ON DELIVERY</p>
                  </div>
                 
              </div>
 
              <div className=' w-full text-end mt-8'>
                  <button type='submit' className=' bg-black text-white uppercase px-10 md:px-6 lg:px-10 py-3 text-sm'>Place Order</button>
              </div>
            </div>
        </div>
 
 
    </form>
  )
}
 
export default PlaceOrder
 