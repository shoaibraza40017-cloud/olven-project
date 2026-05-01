// import { createContext, useEffect, useState } from "react";
// import axios from "axios";
// import { toast } from "react-toastify";
// import { useNavigate } from "react-router-dom";

// export const AvishShopContext = createContext();

// const AvishShopContextProvider = ({ children }) => {

//   // ---------------- CONFIG ----------------
//   const currency = "₹";
//   const delivery_fee = 10;
//   const backendUrl = import.meta.env.VITE_BACKEND_URL;
//   const navigate = useNavigate();

//   // ---------------- STATES ----------------
//   const [products, setProducts] = useState([]);
//   const [cartItems, setCartItems] = useState({});
//   const [cartReady, setCartReady] = useState(false); // ✅ NEW
//   const [search, setSearch] = useState("");
//   const [showSearch, setShowSearch] = useState(false);
//   const [wishlistItems, setWishlistItems] = useState([]);
//   const [appliedCoupon, setAppliedCoupon] = useState(null);

//   // ---------------- AUTH ----------------
//   const [token, setToken] = useState(
//     localStorage.getItem("token") || ""
//   );

//   const authHeaders = {
//     Authorization: `Bearer ${token}`,
//   };

//   // ---------------- GET PRODUCTS ----------------
//   const getProductsData = async () => {
//     try {
//       const res = await axios.get(
//         `${backendUrl}/api/avish-cart/avish-list`
//       );

//       if (res.data.success) {
//         setProducts(res.data.products);
//       } else {
//         toast.error(res.data.message);
//       }
//     } catch (err) {
//       console.error("Product fetch error:", err);
//       toast.error("Failed to load products");
//     }
//   };

//   // ---------------- GET USER CART ----------------
//   const getUserCart = async () => {
//     if (!token) return;

//     try {
//       const res = await axios.post(
//         `${backendUrl}/api/avish-cart/avish-get`,
//         {},
//         { headers: authHeaders }
//       );

//       if (res.data.success && res.data.cartData) {
//         setCartItems(res.data.cartData);
//       } else {
//         setCartItems({});
//       }

//       setCartReady(true); // ✅ cart loaded
//     } catch (err) {
//       console.error("Cart fetch error:", err);
//       setCartItems({});
//       setCartReady(true);
//     }
//   };

//   // ---------------- ADD TO CART ----------------
// const addToCart = async (itemId, size) => {
//   if (!token) {
//     toast.error("Please login to continue");
//     navigate("/login");
//     return;
//   }

//   try {
//     const res = await axios.post(
//       `${backendUrl}/api/avish-cart/avish-add`,
//       { itemId, size },
//       { headers: authHeaders }
//     );

//     if (res.data.success) {
//       getUserCart();
//     } else {
//       toast.error(res.data.message);
//     }
//   } catch {
//     toast.error("Failed to add to cart");
//   }
// };

//   // ---------------- UPDATE QUANTITY ----------------
// const updateQuantity = async (itemId, size, quantity) => {
//   const res = await axios.post(
//     `${backendUrl}/api/avish-cart/avish-update`,
//     { itemId, size, quantity },
//     { headers: authHeaders }
//   );

//   if (res.data.success) getUserCart();
//   else toast.error(res.data.message);
// };

//   // ---------------- CART COUNT ----------------
//   const getCartCount = () => {
//   let count = 0;

//   for (const productKey in cartItems) {
//     for (const size in cartItems[productKey]) {
//       count += cartItems[productKey][size];
//     }
//   }

//   return count;
// };

//   // ---------------- CART AMOUNT ----------------
// const getCartAmount = () => {
//   if (!cartReady || products.length === 0) return 0;

//   let total = 0;

//   for (const productKey in cartItems) {
//     const product = products.find(
//       (p) => (p.parentId || p._id) === productKey
//     );

//     if (!product) {
//       console.warn("❌ Product not found for cart key:", productKey);
//       continue;
//     }

//     for (const size in cartItems[productKey]) {
//       total += product.price * cartItems[productKey][size];
//     }
//   }

//   return total;
// };

//   // ---------------- EFFECTS ----------------
//   useEffect(() => {
//     getProductsData();
//   }, []);

//   useEffect(() => {
//     if (token && products.length > 0) {
//       getUserCart(); // ✅ WAIT for products
//     }
//     if (!token) {
//       setCartItems({});
//       setCartReady(true);
//     }
//   }, [token, products]);

//   // ---------------- CONTEXT VALUE ----------------
//   const value = {
//     products,
//     currency,
//     delivery_fee,
//     navigate,

//     search,
//     setSearch,
//     showSearch,
//     setShowSearch,

//     cartItems,
//     addToCart,
//     setCartItems,
//     getCartCount,
//     updateQuantity,
//     getCartAmount,

//     backendUrl,
//     token,
//     setToken,

//     wishlistItems,
//     setWishlistItems,
//     appliedCoupon,
//     setAppliedCoupon,
//   };

//   return (
//     <AvishShopContext.Provider value={value}>
//       {children}
//     </AvishShopContext.Provider>
//   );
// };

// export default AvishShopContextProvider;