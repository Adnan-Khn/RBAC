import { createContext, useContext, useEffect, useState } from "react";

import { axiosInstance } from "../utils/axios";

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [auth, setAuth] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const checkAuth = async () => {
      try {
        const res = await axiosInstance.post("/auth/refresh");
        console.log(res);
        setAuth({
          user: res.data.user,
          accessToken: res.data.accessToken,
        });
      } catch (error) {
        setAuth(null);
        console.log(
          "Session restoration failed:",
          error.response?.data?.message,
        );
      } finally {
        setLoading(false);
      }
    };

    checkAuth();
  }, []);

  return (
    <AuthContext.Provider value={{ auth, setAuth, loading, setLoading }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
