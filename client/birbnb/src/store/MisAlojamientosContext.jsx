import { createContext, useContext, useState } from "react";
import alojamientosMocks from "../mocks/alojamientos";

const MisAlojamientosContext = createContext(); 

export const useMisAlojamientosContext = () => useContext(MisAlojamientosContext);

export const MisAlojamientosProvider = ({ children }) => {
  const [alojamientos, setAlojamientos] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  
  const [currentPage, setCurrentPage] = useState(1);
  const totalDeAlojamientos = alojamientos.length;

  const cargarAlojamientos = (alojamientoReservado) => {
    console.log('MisAlojamientosContext - cargarAlojamientos llamado con:', alojamientoReservado);
    setIsLoading(true);
    try {
      // Agregar el nuevo alojamiento a la lista existente
      setAlojamientos(alojamientosAnteriores => [...alojamientosAnteriores, alojamientoReservado]);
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