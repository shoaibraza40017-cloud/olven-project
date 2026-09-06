import { createContext, useContext, useState } from "react";
import { ShopContext } from "./ShopContext";

export const UserContext = createContext();

const UserContextProvider = ({ children }) => {
  const { user, setUser, getUserProfile } = useContext(ShopContext);
  const [loading, setLoading] = useState(false);

  const refreshUser = () => {
    getUserProfile(localStorage.getItem("token"));
  };

  const value = {
    user,
    setUser,

    loading,
    setLoading,

    refreshUser,
    getUserProfile,
  };

  return (
    <UserContext.Provider value={value}>
      {children}
    </UserContext.Provider>
  );
};

export default UserContextProvider;