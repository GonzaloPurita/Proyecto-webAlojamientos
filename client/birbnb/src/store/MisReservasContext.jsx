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
  const [usuario, setUsuario] = useState({ id: null });
  const [recargarReservas, setRecargarReservas] = useState(false)

  useEffect(() => {
    async function fetchReservas() {
      setIsLoading(true);
      try {
        if (usuario.id != null) {
          let data;

          if (usuario.tipo === "huesped") {
            data = await getUserReservations(usuario.id);
          } else {
            data = await getAnfitrionReservations(usuario.id);
          }

          if (data && Array.isArray(data.data) && usuario.tipo === "huesped") {
            setReservas(data.data);
          }
          else if (data && Array.isArray(data) && usuario.tipo === "anfitrion") {
            setReservas(data);
          } else {
            setReservas([]);
          }
        }
      } catch (error) {
        console.error("Error al obtener reservas:", error);
        setReservas([]);
      } finally {
        setIsLoading(false);
        setRecargarReservas(false)
      }
    }
    fetchReservas();
  }, [usuario, recargarReservas]);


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
    obtenerUsuario,
    setRecargarReservas
  };

  return (
    <MisReservasContext.Provider value={value}>
      {children}
    </MisReservasContext.Provider>  
  );
};