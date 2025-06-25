import { createContext, useContext, useState, useEffect } from "react";
import alojamientosMocks from "../mocks/alojamientos";

const MisReservasContext = createContext();

export const useMisReservasContext = () => useContext(MisReservasContext);

export const MisReservasProvider = ({ children }) => {
  const [alojamientos, setAlojamientos] = useState([alojamientosMocks[0], alojamientosMocks[1], alojamientosMocks[2]]);
  const [isLoading, setIsLoading] = useState(false);
  
  // Estados para paginación
  const [currentPage, setCurrentPage] = useState(1);
  const totalDeAlojamientos = alojamientos.length;

  const cargarAlojamientos = (alojamientoReservado) => {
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
    <MisReservasContext.Provider value={value}>
      {children}
    </MisReservasContext.Provider>
  );
};