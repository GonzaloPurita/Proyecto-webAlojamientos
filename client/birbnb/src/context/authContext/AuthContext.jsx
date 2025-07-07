import React, { createContext, useState, useEffect } from "react";
import { useContext } from "react";
import { jwtDecode } from "jwt-decode";
//import * as userServices from "../../services/userService";
import Swal from "sweetalert2";
import * as userServices from "../../services/userServices";
export const AuthContext = createContext();

export const useAuthContext = () => useContext(AuthContext);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);  
  const [token, setToken] = useState(null); 
  const [loading, setLoading] = useState(true); 

  const logout = () => {
    setToken(null);
    setUser(null);
    localStorage.removeItem("token");
    userServices.logout(); 
  };

  const handleTokenExpiration = (token) => {
  
  try {
    const decoded = jwtDecode(token);
    const expTime = decoded.exp * 1000;
    const timeUntilExpiry = expTime - Date.now();

    if (timeUntilExpiry > 0) {
      setTimeout(() => {
        Swal.fire({
          title: "Sesión expirada",
          text: "Tu sesión ha expirado. Por favor, inicia sesión nuevamente.",
          icon: "warning",
          confirmButtonText: "Aceptar",
          allowOutsideClick: false,
          allowEscapeKey: false,
          backdrop: true,
        }).then((result) => {
          if (result.isConfirmed) {
            logout();
          }
        });
      }, timeUntilExpiry);
    } else {
       Swal.fire({
        title: "Sesión expirada",
        text: "Tu sesión ha expirado. Por favor, inicia sesión nuevamente.",
        icon: "warning",
        confirmButtonText: "Aceptar",
        allowOutsideClick: false,
        allowEscapeKey: false,
        backdrop: true,
      }).then((result) => {
        if (result.isConfirmed) {
          logout();
        }
      });
    }
  } catch (err) {
    logout(); 
  }
};

  useEffect(() => {
    const tokenLocal = localStorage.getItem("token");
    if (tokenLocal) {
      try {
        const decoded = jwtDecode(tokenLocal);
        if (decoded.exp * 1000 > Date.now()) {
          setToken(tokenLocal);
          
          // Cargar datos completos del usuario
          (async () => {
            try {
              const usuarioData = await userServices.getByEmail(decoded.email);
              setUser(usuarioData);
            } catch (error) {
              console.error("Error al cargar usuario:", error);
              // Si falla, usar datos básicos del token
              setUser({
                id: decoded.id,
                email: decoded.email || decoded.user || null,
                nombre: decoded.nombre || null,
                tipo: decoded.tipo || null
              });
            }
          })();
          
          handleTokenExpiration(tokenLocal); 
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
      const result = await userServices.login(userInput, password);
      const { token } = result;
      localStorage.setItem("token", token);
      const decoded = jwtDecode(token);
      setToken(token);
      
      // Cargar datos completos del usuario
      const usuarioData = await userServices.getByEmail(decoded.email);
      setUser(usuarioData);
      
      handleTokenExpiration(token); 
    } catch (error) {
      throw error;
    }
  };

  const changeUserType = async (newType) => {
    try {
      const result = await userServices.changeUserType(user.email, newType);
      
      // actualizo el estado del usuario
      setUser(prev => ({
        ...prev,
        tipo: newType
      }));
      
      return result;
    } catch (error) {
      throw error;
    }
  };

  return (
    <AuthContext.Provider value={{ user, token, login, logout, loading, changeUserType }}>
      {children}
    </AuthContext.Provider>
  );
}