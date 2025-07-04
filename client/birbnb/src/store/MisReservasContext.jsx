import { createContext, useContext, useState } from "react";
import reservasMocks from "../mocks/reservas";
import { getUserReservations, getAnfitrionReservations } from "../services/bookingServices";
import { useEffect } from "react";

const MisReservasContext = createContext();

export const useMisReservasContext = () => useContext(MisReservasContext);

export const MisReservasProvider = ({ children }) => {
  const [reservas, setReservas] = useState([]); 
  const [isLoading, setIsLoading] = useState(true);
  const [currentPage, setCurrentPage] = useState(1);
  const [usuario, setUsuario] = useState({id: null});
  
  useEffect(() => {
    async function fetchReservas() {
      setIsLoading(true);
      try {
        if(usuario.id != null){
          if(usuario.tipo === "huesped") {
            const data = await getUserReservations(usuario.id);
            setReservas(data.data);
          }
          else {
            const data = await getAnfitrionReservations(usuario.id);
            setReservas(data.data);
          }
        }
      } catch (error) {
        console.error("Error al obtener reservas:", error);
        setReservas([]);
      } finally {
        setIsLoading(false);
      }
    }
    
    fetchReservas();
  }, [usuario]);

  const totalDeReservas = reservas.length;

  function obtenerUsuario(){
    return usuario
  }
  
  function setearUsuario(unUser){
    setUsuario(unUser) 
  }

  const value = {
    reservas,
    isLoading,
    currentPage,
    setCurrentPage,
    totalDeReservas,
    setearUsuario,
    obtenerUsuario
  };

  return (
    <MisReservasContext.Provider value={value}>
      {children}
    </MisReservasContext.Provider>
  );
};