import { createContext, useEffect, useState } from "react";
import { getProfile } from "../services/userService";

export const UserContext = createContext();

const UserContextProvider = ({ children }) => {
  const [user, setUser] = useState(null);

  const [loading, setLoading] = useState(true);

  const token = localStorage.getItem("token");

  const getUserProfile = async () => {
    try {
      if (!token) {
        setUser(null);
        return;
      }

      const data = await getProfile();

      if (data.success) {
        setUser(data.user);
      } else {
        setUser(null);
      }
    } catch (error) {
      console.log("Profile Error:", error);

      setUser(null);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    getUserProfile();
  }, [token]);

  const refreshUser = () => {
    getUserProfile();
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