import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import { BrowserRouter } from "react-router-dom";
import ShopContextProvider from "./context/ShopContext.jsx";
import { HelmetProvider } from "react-helmet-async";
import { GoogleOAuthProvider } from "@react-oauth/google";

createRoot(document.getElementById("root")).render(
  <GoogleOAuthProvider
    clientId={import.meta.env.VITE_GOOGLE_CLIENT_ID}
  >
    <HelmetProvider>
      <BrowserRouter>
        <ShopContextProvider>
          {/* <AvishShopContextProvider> */}
          <App />
          {/* </AvishShopContextProvider> */}
        </ShopContextProvider>
      </BrowserRouter>
    </HelmetProvider>
  </GoogleOAuthProvider>
);