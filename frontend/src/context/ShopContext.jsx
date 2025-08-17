// import { createContext, useEffect, useState } from "react";
// // import { products } from "../assets/assets";
// import { toast } from "react-toastify";
// import { useNavigate } from "react-router-dom";
// import axios from 'axios'

// export const ShopContext= createContext();

// const ShopContextProvider = (props)=>{

//   const currency='₹';
//   const delivery_fee=10;
//   const [search,setSearch]=useState('');
//   const [showSearch,setShowSearch]=useState(false)
//   const [cartItems,setCartItems]=useState({})
//   const navigate=useNavigate()


//   const backendUrl = import.meta.env.VITE_BACKEND_URL
//   const [products,setProduucts]=useState([])
//   const [token,setToken]=useState('')


//   // wishlist
//   const [wishlistItems, setWishlistItems] = useState([])


//   const addToCart= async (itemId,size)=>{

//     if (!token) {
//     toast.error("You need to login to use AddToCart");

//     // Save the redirect URL with productId
//     localStorage.setItem("redirectAfterLogin", `/product/${itemId}`);

//     navigate("/login");
//     return;
//   }
//     if(!size){
//       toast.error("Please select the Product Size")
//       return
//     }

//     let cartData= structuredClone(cartItems)
//     if(cartData[itemId]){
//         if(cartData[itemId][size]){
//             cartData[itemId][size]+=1
//         }
//         else{
//           cartData[itemId][size]=1;
//         }
//     }
//     else{
//       cartData[itemId]={};
//       cartData[itemId][size]=1;
//     }
//     setCartItems(cartData)
//     toast.success("Product added to cart")

//     if(token){
//       try {
//         await axios.post(backendUrl + '/api/cart/add',{itemId,size},{headers:{token}})

//       } catch (error) {
//           console.log(error)
//           toast.error(error.message)
//       }
//     }
//   }


//   const getCartCount=()=>{
//     let totalCount=0;
//     for(const items in cartItems){
//       for(const item in cartItems[items]){
//           try {
//             if(cartItems[items][item]>0){
//                 totalCount+=cartItems[items][item]
//             }
//           } catch (error) {
            
//           }
//       }
//     }
//     return totalCount;
//   }

//   const updateQuantity=async(itemId,size,quantity)=>{
//      let cartData=structuredClone(cartItems);
//      cartData[itemId][size]=quantity;

//      setCartItems(cartData);

//      if(token){
//       try {
//        await axios.post(backendUrl + '/api/cart/update', {itemId,size,quantity},{headers:{token}})
//       } catch (error) {
//          console.log(error)
//          toast.error(error.message)
//       }
//     }
//   }


//   const getCartAmount=()=>{
//       let totalAmount=0;
//       for(const items in cartItems){
//         let itemInfo=products.find((product)=>product._id===items);
//         for(const item in cartItems[items]){
//             try {
//               if(cartItems[items][item]>0){
//                   totalAmount+=itemInfo.price*cartItems[items][item]
//               }
//             } catch (error) {
              
//             }
//         }
//       }
//       return totalAmount;
//   }



//   const getProductsData = async()=>{
//     try {
//       const response = await axios.get(backendUrl + '/api/product/list')
//       if(response.data.success){
//         setProduucts(response.data.products)
//       }else{
//         toast.error(response.data.message)
//       }
//     } catch (error) {
//       console.log(error)
//       toast.error(error.message)
//     }
//   }

//   const getUserCart= async(token)=>{
//     try {
//       const response = await axios.post(backendUrl + '/api/cart/get',{},{headers:{token}})
//       if(response.data.success){
//         setCartItems(response.data.cartData)
//       }
//     } catch (error) {
//       console.log(error)
//       toast.error(error.message)
//     }
//   }



//   // wishlist
//   const getUserWishlist = async (token) => {
//     try {
//       const response = await axios.post(backendUrl + '/api/wishlist/get', {}, { headers: { token } })
//       if (response.data.success) {
//         setWishlistItems(response.data.wishlist)
//       }
//     } catch (error) {
//       console.log(error)
//       toast.error(error.message)
//     }
//   }

//   const addToWishlist = async (productId) => {
//     if (!token) {
//       toast.error("You need to login to use Wishlist")
//       return false
//     }
  
//     try {
//       const response = await axios.post(backendUrl + '/api/wishlist/add', { productId }, { headers: { token } })
//       if (response.data.success) {
//         toast.success("Added to Wishlist")
//         getUserWishlist(token)  // refresh
//         return true
//       } else {
//         toast.error(response.data.message)
//         return false
//       }
//     } catch (error) {
//       console.log(error)
//       toast.error(error.message)
//       return false
//     }
//   }

//   const updateUserWishlist = async (productId) => {
//     if (!token) {
//       toast.error("You need to login to update Wishlist")
//       return
//     }
  
//     try {
//       const response = await axios.post(backendUrl + '/api/wishlist/update', { productId }, { headers: { token } })
//       if (response.data.success) {
//         toast.success("Removed from Wishlist")
//         getUserWishlist(token)  // refresh list
//         return true
//       } else {
//         toast.error(response.data.message)
//         return false
//       }
//     } catch (error) {
//       console.log(error)
//       toast.error(error.message)
//       return false
//     }
//   }
  

//   // wishlist
//   useEffect(() => {
//     if (!token && localStorage.getItem('token')) {
//       const t = localStorage.getItem('token')
//       setToken(t)
//       getUserCart(t)
//       getUserWishlist(t)
//     }
//   }, [])
  

//   useEffect(()=>{
//       getProductsData()
//   },[])

//   useEffect(()=>{
//     if(!token && localStorage.getItem('token')){
//         setToken(localStorage.getItem('token'))
//         getUserCart(localStorage.getItem('token'))
//     }
//   },[])


//   const value={
//       products,currency,delivery_fee,navigate,
//       search,setSearch,showSearch,setShowSearch,
//       cartItems,addToCart,setCartItems,
//       getCartCount,updateQuantity,getCartAmount,
//       backendUrl,token,setToken,
//       wishlistItems, addToWishlist, getUserWishlist, setWishlistItems, updateUserWishlist

//   }
//   return(
//     <ShopContext.Provider value={value}>
//       {props.children}
//     </ShopContext.Provider>
//   )
// }

// export default ShopContextProvider;


import { createContext, useEffect, useState } from "react";
// import { products } from "../assets/assets";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";
import axios from 'axios'
 
export const ShopContext= createContext();
 
const ShopContextProvider = (props)=>{
 
  const currency='₹';
  const delivery_fee=10;
  const [search,setSearch]=useState('');
  const [showSearch,setShowSearch]=useState(false)
  const [cartItems,setCartItems]=useState({})
  const navigate=useNavigate()
 
 
  const backendUrl = import.meta.env.VITE_BACKEND_URL
  const [products,setProduucts]=useState([])
  const [token,setToken]=useState('')
 
 
  // wishlist
  const [wishlistItems, setWishlistItems] = useState([])
  const [appliedCoupon, setAppliedCoupon] = useState(null);
 
 
 
  const addToCart= async (itemId,size)=>{
 
    if (!token) {
    toast.error("You need to login to use AddToCart");
 
    // Save the redirect URL with productId
    localStorage.setItem("redirectAfterLogin", `/product/${itemId}`);
 
    navigate("/login");
    return;
  }
    if(!size){
      toast.error("Please select the Product Size")
      return
    }
 
    let cartData= structuredClone(cartItems)
    if(cartData[itemId]){
        if(cartData[itemId][size]){
            cartData[itemId][size]+=1
        }
        else{
          cartData[itemId][size]=1;
        }
    }
    else{
      cartData[itemId]={};
      cartData[itemId][size]=1;
    }
    setCartItems(cartData)
    toast.success("Product added to cart")
 
    if(token){
      try {
        await axios.post(backendUrl + '/api/cart/add',{itemId,size},{headers:{token}})
 
      } catch (error) {
          console.log(error)
          toast.error(error.message)
      }
    }
  }
 
 
  const getCartCount=()=>{
    let totalCount=0;
    for(const items in cartItems){
      for(const item in cartItems[items]){
          try {
            if(cartItems[items][item]>0){
                totalCount+=cartItems[items][item]
            }
          } catch (error) {
           
          }
      }
    }
    return totalCount;
  }
 
  const updateQuantity=async(itemId,size,quantity)=>{
     let cartData=structuredClone(cartItems);
     cartData[itemId][size]=quantity;
 
     setCartItems(cartData);
 
     if(token){
      try {
       await axios.post(backendUrl + '/api/cart/update', {itemId,size,quantity},{headers:{token}})
      } catch (error) {
         console.log(error)
         toast.error(error.message)
      }
    }
  }
 
 
  const getCartAmount=()=>{
      let totalAmount=0;
      for(const items in cartItems){
        let itemInfo=products.find((product)=>product._id===items);
        for(const item in cartItems[items]){
            try {
              if(cartItems[items][item]>0){
                  totalAmount+=itemInfo.price*cartItems[items][item]
              }
            } catch (error) {
             
            }
        }
      }
      return totalAmount;
  }
 
 
 
  const getProductsData = async()=>{
    try {
      const response = await axios.get(backendUrl + '/api/product/list')
      if(response.data.success){
        setProduucts(response.data.products)
      }else{
        toast.error(response.data.message)
      }
    } catch (error) {
      console.log(error)
      toast.error(error.message)
    }
  }
 
  const getUserCart= async(token)=>{
    try {
      const response = await axios.post(backendUrl + '/api/cart/get',{},{headers:{token}})
      if(response.data.success){
        setCartItems(response.data.cartData)
      }
    } catch (error) {
      console.log(error)
      toast.error(error.message)
    }
  }
 
 
 
  // wishlist
  const getUserWishlist = async (token) => {
    try {
      const response = await axios.post(backendUrl + '/api/wishlist/get', {}, { headers: { token } })
      if (response.data.success) {
        setWishlistItems(response.data.wishlist)
      }
    } catch (error) {
      console.log(error)
      toast.error(error.message)
    }
  }
 
  const addToWishlist = async (productId) => {
    if (!token) {
      toast.error("You need to login to use Wishlist")
      return false
    }
 
    try {
      const response = await axios.post(backendUrl + '/api/wishlist/add', { productId }, { headers: { token } })
      if (response.data.success) {
        toast.success("Added to Wishlist")
        getUserWishlist(token)  // refresh
        return true
      } else {
        toast.error(response.data.message)
        return false
      }
    } catch (error) {
      console.log(error)
      toast.error(error.message)
      return false
    }
  }
 
  const updateUserWishlist = async (productId) => {
    if (!token) {
      toast.error("You need to login to update Wishlist")
      return
    }
 
    try {
      const response = await axios.post(backendUrl + '/api/wishlist/update', { productId }, { headers: { token } })
      if (response.data.success) {
        toast.success("Removed from Wishlist")
        getUserWishlist(token)  // refresh list
        return true
      } else {
        toast.error(response.data.message)
        return false
      }
    } catch (error) {
      console.log(error)
      toast.error(error.message)
      return false
    }
  }
 
 
  // wishlist
  useEffect(() => {
    if (!token && localStorage.getItem('token')) {
      const t = localStorage.getItem('token')
      setToken(t)
      getUserCart(t)
      getUserWishlist(t)
    }
  }, [])
 
 
  useEffect(()=>{
      getProductsData()
  },[])
 
  useEffect(()=>{
    if(!token && localStorage.getItem('token')){
        setToken(localStorage.getItem('token'))
        getUserCart(localStorage.getItem('token'))
    }
  },[])
 
 
  const value={
      products,currency,delivery_fee,navigate,
      search,setSearch,showSearch,setShowSearch,
      cartItems,addToCart,setCartItems,
      getCartCount,updateQuantity,getCartAmount,
      backendUrl,token,setToken,
      wishlistItems, addToWishlist, getUserWishlist, setWishlistItems, updateUserWishlist,
      appliedCoupon, setAppliedCoupon
 
 
  }
  return(
    <ShopContext.Provider value={value}>
      {props.children}
    </ShopContext.Provider>
  )
}
 
export default ShopContextProvider;
 