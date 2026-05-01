import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import { BrowserRouter } from "react-router-dom";
import ShopContextProvider from "./context/ShopContext.jsx";
// import AvishShopContextProvider from "./context/AvishShopContext.jsx";
import { HelmetProvider } from "react-helmet-async";

createRoot(document.getElementById("root")).render(
  <HelmetProvider>
    <BrowserRouter>
      <ShopContextProvider>
        {/* <AvishShopContextProvider> */}
          <App />
        {/* </AvishShopContextProvider> */}
      </ShopContextProvider>
    </BrowserRouter>
  </HelmetProvider>
);