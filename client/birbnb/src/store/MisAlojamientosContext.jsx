import { createContext, useContext, useState, useEffect } from "react";
import { getAlojamientosByAnfitrion } from "../services/accommodationServices";
import { useAuthContext } from "../context/authContext/AuthContext";

const MisAlojamientosContext = createContext(); 

export const useMisAlojamientosContext = () => useContext(MisAlojamientosContext);

export const MisAlojamientosProvider = ({ children }) => {
  const [alojamientos, setAlojamientos] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const { user } = useAuthContext()
  
  const [currentPage, setCurrentPage] = useState(1);
  const totalDeAlojamientos = alojamientos.length;

  const cargarAlojamientosIniciales = async () => {
    setIsLoading(true);
    try {
      let alojamientosData = []
      if(user){
        if(user.id && user.tipo === "anfitrion"){
          alojamientosData = await getAlojamientosByAnfitrion(user.id);
          console.log("alojamientos: " + alojamientosData)
        }
      }
      
      setAlojamientos(alojamientosData);
    } catch (error) {
      console.error("Error al cargar alojamientos iniciales:", error);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    cargarAlojamientosIniciales();
  }, [user]);
  
  const cargarAlojamientos = (alojamientoADecidir) => {
    setIsLoading(true);
    try {
      setAlojamientos(alojamientosAnteriores => [...alojamientosAnteriores, alojamientoADecidir]);
    } catch (error) {
      console.error("Error al cargar alojamiento:", error);
    } finally {
      setIsLoading(false);
    }
  };

  const value = {
    alojamientos,
    isLoading,
    cargarAlojamientos,
    cargarAlojamientosIniciales,
    currentPage,
    setCurrentPage,
    totalDeAlojamientos
  };

  return (
    <MisAlojamientosContext.Provider value={value}>
      {children}
    </MisAlojamientosContext.Provider>
  );
};