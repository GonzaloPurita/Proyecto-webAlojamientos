import React, { createContext, useState, useEffect } from "react";
import { jwtDecode } from "jwt-decode";
import * as userService from "../../services/userService";

export const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);  
  const [token, setToken] = useState(null); 
  const [loading, setLoading] = useState(true); 


  useEffect(() => {
    const tokenLocal = localStorage.getItem("token");
    if (tokenLocal) {
      try {
        const decoded = jwtDecode(tokenLocal);
        if (decoded.exp * 1000 > Date.now()) {
          setToken(tokenLocal);
          setUser({
            id: decoded.id,
            email: decoded.email || decoded.user || null,
            
          });
        } else {
          localStorage.removeItem("token");
        }
      } catch (error) {
        localStorage.removeItem("token");
      }
    }
    setLoading(false);
  }, []);

  
  const login = async (userInput, password) => {
    try {
      const result = await userService.login(userInput, password);
      const { token } = result;
      localStorage.setItem("token", token);
      const decoded = jwtDecode(token);
      setToken(token);
      setUser({
        id: decoded.id,
        email: decoded.email || decoded.user || null,
      });
    } catch (error) {
      throw error; 
    }
  };

  const logout = () => {
    userService.logout(); 
    setToken(null);
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, token, login, logout, loading }}>
      {children}
    </AuthContext.Provider>
  );
}
