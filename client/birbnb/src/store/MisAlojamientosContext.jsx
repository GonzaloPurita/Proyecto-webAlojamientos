import { createContext, useContext, useState } from "react";
import alojamientosMocks from "../mocks/alojamientos";

const MisAlojamientosContext = createContext(); 

export const useMisAlojamientosContext = () => useContext(MisAlojamientosContext);

// ID del context para debuggear
const PROVIDER_ID = Math.random().toString(36).substr(2, 9);

export const MisAlojamientosProvider = ({ children }) => {
  const [alojamientos, setAlojamientos] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  
  console.log('MisAlojamientosProvider - Renderizando con ID:', PROVIDER_ID, 'alojamientos:', alojamientos);
  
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
    totalDeAlojamientos,
    contextId: PROVIDER_ID
  };

  console.log('MisAlojamientosProvider - Value que se va a proveer:', {contextId: PROVIDER_ID, alojamientosLength: alojamientos.length});

  return (
    <MisAlojamientosContext.Provider value={value}>
      {children}
    </MisAlojamientosContext.Provider>
  );
};