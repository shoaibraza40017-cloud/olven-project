import { createContext, useEffect, useState } from "react";
import axios from "axios";

export const UserContext = createContext();

const UserContextProvider = ({ children }) => {
  const backendUrl = import.meta.env.VITE_BACKEND_URL;

  const [user, setUser] = useState(null);

  const [loading, setLoading] = useState(true);

  const token = localStorage.getItem("token");

  const getUserProfile = async () => {
    try {
      if (!token) {
        setUser(null);
        return;
      }

      const { data } = await axios.get(
        backendUrl + "/api/user/profile",
        {
          headers: {
            token,
          },
        }
      );

      if (data.success) {
        setUser(data.user);
      } else {
        setUser(null);
      }
    } catch (error) {
      console.log(error);
      setUser(null);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    getUserProfile();
  }, [token]);

  const value = {
    user,
    setUser,

    loading,
    setLoading,

    getUserProfile,
  };

  return (
    <UserContext.Provider value={value}>
      {children}
    </UserContext.Provider>
  );
};

export default UserContextProvider;