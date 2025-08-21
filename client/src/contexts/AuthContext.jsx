import { createContext, useState, useContext, useEffect } from "react";
import { setTokenExpiredHandler } from "../services/apiMuseumsStats.jsx";


export const AuthContext = createContext(null);


export const AuthProvider = ({ children }) => {

  const [token, setToken] = useState(null);
  const [user, setUser] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  const isAuthenticated = !!token;

  const verifyTokenValidity = async (tokenToVerify) => {
    try {
      const response = await fetch("http://localhost:5000/protected", {
        method: "GET",
        headers: {
          "Authorization": `Bearer ${tokenToVerify}`,
          "Content-Type": "application/json",
        },
      });

      return response.ok;

    } catch (error) {
      console.error("Token verification error :", error);
      return false;
    }
  };


  useEffect(() => {

    const initializeAuth = async () => {

      const savedToken = localStorage.getItem("token");

      if (savedToken) {

        const isValid = await verifyTokenValidity(savedToken);

        if (isValid) {
          setToken(savedToken);
          console.log("Valid token retrieved from localStorage");
        } else {

          localStorage.removeItem("token");
          console.log("Invalid token removed from localStorage");
        }
      }

      setIsLoading(false);
    };

    initializeAuth();

    setTokenExpiredHandler(handleTokenExpired);

  }, []);




  const login = async (email, password) => {
    try {
      const response = await fetch("http://localhost:5000/auth/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ email, password }),
      });

      if (!response.ok) {
        throw new Error("Invalid email or password");
      }

      const data = await response.json();


      setToken(data.token);
      localStorage.setItem("token", data.token);

      return true;

    } catch (error) {

      console.error("Login error :", error.message);
      return false;

    }
  };


  const logout = () => {
    setToken(null);
    setUser(null);
    localStorage.removeItem("token");
  };


  const handleTokenExpired = () => {
    console.log("Expired token detected, automatic logout");
    logout();
  };

  if (isLoading) {
    return <div>Loading...</div>;
  }


  return (
    <AuthContext.Provider
      value={{ token, user, isAuthenticated, login, logout,handleTokenExpired }}
    >
      {children}
    </AuthContext.Provider>
  );
};


export const useAuth = () => {
  return useContext(AuthContext);
};
