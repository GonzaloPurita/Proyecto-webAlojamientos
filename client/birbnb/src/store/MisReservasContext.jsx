import { createContext, useContext, useState } from "react";
import reservasMocks from "../mocks/reservas";

const MisReservasContext = createContext();

export const useMisReservasContext = () => useContext(MisReservasContext);

export const MisReservasProvider = ({ children }) => {
  const [reservas, setReservas] = useState(reservasMocks);
  const [isLoading, setIsLoading] = useState(false);
  
  // Estados para paginación
  const [currentPage, setCurrentPage] = useState(1);
  const totalDeReservas = reservas.length;

  const cargarReserva = (nuevaReserva) => {
    setIsLoading(true);
    try {
      setReservas(reservasAnteriores => [...reservasAnteriores, nuevaReserva]);
    } catch (error) {
      console.error("Error al cargar alojamiento:", error);
    } finally {
      setIsLoading(false);
    }
  };

  const value = {
    reservas,
    isLoading,
    cargarReserva,
    currentPage,
    setCurrentPage,
    totalDeReservas
  };

  return (
    <MisReservasContext.Provider value={value}>
      {children}
    </MisReservasContext.Provider>
  );
};