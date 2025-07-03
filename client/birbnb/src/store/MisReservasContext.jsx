import { createContext, useContext, useState } from "react";
import reservasMocks from "../mocks/reservas";

const MisReservasContext = createContext();

export const useMisReservasContext = () => useContext(MisReservasContext);

export const MisReservasProvider = ({ children }) => {
  const [reservas, setReservas] = useState(reservasMocks);
  const [isLoading, setIsLoading] = useState(false);
  const [fechasReserva, setFechasReserva] = useState({fechaInicio: null, fechaFin: null})

  // Estados para paginación
  const [currentPage, setCurrentPage] = useState(1);
  const totalDeReservas = reservas.length;

  function cargarReserva(nuevaReserva){
    setIsLoading(true);
    try {
      setReservas(reservasAnteriores => [...reservasAnteriores, nuevaReserva]);
    } catch (error) {
      console.error("Error al cargar reserva:", error);
    } finally {
      setIsLoading(false);
    }
  };

  function getFechas(){
    return fechasReserva
  }

  function cargarFechas(fechaI, fechaF){
    console.log("Cargando fechas: " + fechaI + " y " + fechaF)
    setFechasReserva({
      fechaInicio: fechaI, 
      fechaFin: fechaF
    })
  };

  const value = {
    reservas,
    isLoading,
    cargarReserva,
    currentPage,
    setCurrentPage,
    totalDeReservas,
    cargarFechas,
    getFechas
  };

  return (
    <MisReservasContext.Provider value={value}>
      {children}
    </MisReservasContext.Provider>
  );
};