
import { createContext, useEffect, useRef, useState } from "react";
// import { products } from "../assets/assets";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";
import { assets } from "../assets/assets";
import axios from 'axios'
 
export const ShopContext= createContext();
 
const ShopContextProvider = (props)=>{
 
  const [token, setToken] = useState(
    localStorage.getItem("token") || ""
  );

  const isExpiredTokenError = (message = "") =>
    /invalid|expired|authorized|token/i.test(message);

  const handleAuthFailure = (message = "") => {
    if (!isExpiredTokenError(message)) return false;

    localStorage.removeItem("token");
    setToken("");
    setUser(null);
    setCartItems({});
    setWishlistItems([]);
    return true;
  };
  const currency='₹';
  const delivery_fee= 41;
  const [search,setSearch]=useState('');
  const [showSearch,setShowSearch]=useState(false)
  const [cartItems,setCartItems]=useState({})
  const navigate=useNavigate()
  const [user, setUser] = useState(null);
 
 
  const backendUrl = import.meta.env.VITE_BACKEND_URL
  const [products,setProduucts]=useState([])
  const [media, setMedia] = useState([])
  const mediaRequestRef = useRef(null)
  const [wishlistItems, setWishlistItems] = useState([])
 
 
  // wishlist
  const [appliedCoupon, setAppliedCoupon] = useState(null);
 
 
 
const addToCart = async (itemId, size) => {

  if (!token) {
    toast.error("You need to login to use AddToCart");

    // Save the redirect URL with productId
    localStorage.setItem("redirectAfterLogin", `/product/${itemId}`);

    navigate("/login");
    return;
  }

  if (!size) {
    toast.error("Please select the Product Size");
    return;
  }

  let cartData = structuredClone(cartItems);

  if (cartData[itemId]) {
    if (cartData[itemId][size]) {
      cartData[itemId][size] += 1;
    } else {
      cartData[itemId][size] = 1;
    }
  } else {
    cartData[itemId] = {};
    cartData[itemId][size] = 1;
  }

  setCartItems(cartData);

  try {
    await axios.post(
      `${backendUrl}/api/cart/add`,
      { itemId, size },
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );
  } catch (error) {
    console.log(error);
    toast.error(error.response?.data?.message || error.message);
  }
};
 
 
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

  const FREE_DELIVERY_LIMIT = 1499;
const DELIVERY_CHARGE = 41;

const getDeliveryCharge = () => {
  const subtotal = getCartAmount();

  return subtotal >= FREE_DELIVERY_LIMIT
    ? 0
    : DELIVERY_CHARGE;
};

const getTotalAmount = () => {
  return getCartAmount() + getDeliveryCharge();
};
 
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

  const getMediaData = async () => {
    if (mediaRequestRef.current) return mediaRequestRef.current;

    mediaRequestRef.current = axios.get(`${backendUrl}/api/media`)
      .then(({ data }) => {
        const mediaData = data.data || data || [];
        setMedia(mediaData);
        return mediaData;
      })
      .catch((error) => {
        mediaRequestRef.current = null;
        console.error(error);
        return [];
      });

    return mediaRequestRef.current;
  }
 
  // const getUserCart= async(token)=>{
  //   try {
  //     const response = await axios.post(backendUrl + '/api/cart/get',{},{headers:{token}})
  //     if(response.data.success){
  //       setCartItems(response.data.cartData)
  //     }
  //   } catch (error) {
  //     console.log(error)
  //     toast.error(error.message)
  //   }
  // }
 
// const getUserProfile = async (token) => {
//   try {
//     const response = await axios.get(
//       backendUrl + "/api/user/profile",
//       {
//         headers: {
//           Authorization: `Bearer ${token}`
//         }
//       }
//     );

//     console.log(response.data);

//     if (response.data.success) {
//       setUser(response.data.user);
//     }
//   } catch (error) {
//     console.log(error);
//   }
// };
 
  // wishlist
  

  const getUserCart = async (token) => {
  try {
    const response = await axios.post(
      backendUrl + "/api/cart/get",
      {},
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );

    if (response.data.success) {
      setCartItems(response.data.cartData);
    } else if (!handleAuthFailure(response.data.message)) {
      toast.error(response.data.message);
    }
  } catch (error) {
    const message = error.response?.data?.message || error.message;
    if (!handleAuthFailure(message)) {
      console.log(error);
      toast.error(message);
    }
  }
};


  const getUserProfile = async (token) => {
  try {
    const response = await axios.get(
      backendUrl + "/api/user/profile",
      {
        headers: {
          Authorization: `Bearer ${token}`
        }
      }
    );

    if (response.data.success) {
      setUser(response.data.user);
    } else {
      handleAuthFailure(response.data.message);
    }
  } catch (error) {
    const message = error.response?.data?.message || error.message;
    if (!handleAuthFailure(message)) console.log(error);
  }
};

const getProfileImage = () => {
  if (!user) {
    return assets.default_avatar;
  }

  // Google Login
  if (user.profileImage) {
    return user.profileImage;
  }

  // Email Register - Male
  if (user.gender === "Male") {
    return assets.male_avatar;
  }

  // Email Register - Female
  if (user.gender === "Female") {
    return assets.female_avatar;
  }

  // Default Avatar
  return assets.default_avatar;
};
  
 // =========================
// GET USER WISHLIST
// =========================
const getUserWishlist = async (token) => {
  if (!token) return;

  try {
    const response = await axios.post(
      `${backendUrl}/api/wishlist/get`,
      {},
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );

    if (response.data.success) {
      setWishlistItems(response.data.wishlist);
    } else if (!handleAuthFailure(response.data.message)) {
      toast.error(response.data.message);
    }
  } catch (error) {
    const message = error.response?.data?.message || error.message;
    if (!handleAuthFailure(message)) {
      console.error(error);
      toast.error(message);
    }
  }
};

// =========================
// ADD TO WISHLIST
// =========================
const addToWishlist = async (productId) => {
  if (!token) {
    toast.error("You need to login to use Wishlist");
    return false;
  }

  try {
    const response = await axios.post(
      `${backendUrl}/api/wishlist/add`,
      { productId },
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );

    if (response.data.success) {
      toast.success("Added to Wishlist");
      await getUserWishlist(token);
      return true;
    } else {
      toast.error(response.data.message);
      return false;
    }
  } catch (error) {
    console.error(error);
    toast.error(error.response?.data?.message || error.message);
    return false;
  }
};

// =========================
// REMOVE FROM WISHLIST
// =========================
const updateUserWishlist = async (productId) => {
  if (!token) {
    toast.error("You need to login to update Wishlist");
    return false;
  }

  try {
    const response = await axios.post(
      `${backendUrl}/api/wishlist/update`,
      { productId },
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );

    if (response.data.success) {
      toast.success("Removed from Wishlist");
      await getUserWishlist(token);
      return true;
    } else {
      toast.error(response.data.message);
      return false;
    }
  } catch (error) {
    console.error(error);
    toast.error(error.response?.data?.message || error.message);
    return false;
  }
};
 
 
const clearCart = () => {
  setCartItems({});
  localStorage.removeItem("cart");
};


useEffect(() => {
  if (token) {
    getUserCart(token);
    getUserWishlist(token);
    getUserProfile(token);
  }
}, [token]);
 
 
  useEffect(()=>{
      getProductsData()
  },[])

  useEffect(() => {
    getMediaData()
  }, [])
 
  const value={
      products,getProductsData,media,getMediaData,currency,delivery_fee,navigate,
      search,setSearch,showSearch,setShowSearch,
      cartItems,setCartItems,clearCart,addToCart,
      getCartCount,updateQuantity,getCartAmount, getDeliveryCharge, getTotalAmount, 
      backendUrl,token,setToken,user, setUser,  getProfileImage,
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
 