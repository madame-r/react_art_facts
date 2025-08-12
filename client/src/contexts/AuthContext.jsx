import React, { createContext, useState, useContext } from "react";

export const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [token, setToken] = useState(null);
  const [user, setUser] = useState(null);

  const isAuthenticated = !!token;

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
      // Gérer les erreurs HTTP, ex: mauvais email/mot de passe
      throw new Error("Email ou mot de passe invalide");
    }

    const data = await response.json();

    // stocker le token dans le state et localStorage pour persistance
    setToken(data.token);
    localStorage.setItem("token", data.token);

    // Tu peux aussi décoder le token JWT pour extraire user info si besoin
    // mais ici on laisse user à null ou à gérer plus tard.

    return true; // succès
  } catch (error) {
    console.error("Erreur login :", error.message);
    return false; // échec
  }
};


  const logout = () => {
    setToken(null);
    setUser(null);
  };

  return (
    <AuthContext.Provider
      value={{ token, user, isAuthenticated, login, logout }}
    >
      {children}
    </AuthContext.Provider>
  );
};


export const useAuth = () => {
  return useContext(AuthContext);
};
