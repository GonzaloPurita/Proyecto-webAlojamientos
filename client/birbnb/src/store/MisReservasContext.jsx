import { createContext, useContext, useState } from "react";
import reservasMocks from "../mocks/reservas";
import { getUserReservations, getAnfitrionReservations } from "../services/bookingServices";
import { useEffect } from "react";
import { useAuthContext } from "../context/authContext/AuthContext";

const MisReservasContext = createContext();

export const useMisReservasContext = () => useContext(MisReservasContext);

export const MisReservasProvider = ({ children }) => {
  const [reservas, setReservas] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [currentPage, setCurrentPage] = useState(1);
  const [recargarReservas, setRecargarReservas] = useState(false)
  const {user} = useAuthContext()

  const delay = (ms) => new Promise(resolve => setTimeout(resolve, ms));

  useEffect(() => {
    async function fetchReservas() {
      setIsLoading(true);
      try {
        if (user && user.id != null) {
          let data;

          if (user.tipo === "huesped") {
            data = await getUserReservations(user.id);
          } else {
            data = await getAnfitrionReservations(user.id);
          }

          if (data && Array.isArray(data.data) && user.tipo === "huesped") {
            setReservas(data.data);
          } 
          else if (data && Array.isArray(data) && user.tipo === "anfitrion") {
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
  }, [user, recargarReservas]);


  const totalDeReservas = reservas.length;

  function obtenerUsuario(){
    return user
  }

  const value = {
    reservas,
    isLoading,
    currentPage,
    setCurrentPage,
    totalDeReservas,
    obtenerUsuario,
    setRecargarReservas
  };

  return (
    <MisReservasContext.Provider value={value}>
      {children}
    </MisReservasContext.Provider>  
  );
};