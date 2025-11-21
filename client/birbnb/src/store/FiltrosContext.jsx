import { createContext, useContext, useState, useEffect } from "react";
import { getAllAccommodations } from "../services/accommodationServices.js";

const FiltrosContext = createContext();

export const useFiltrosContext = () => useContext(FiltrosContext);

export const FiltrosProvider = ({ children }) => {
  const [filtros, setFiltros] = useState({});
  const [alojamientos, setAlojamientos] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [limit, setLimit] = useState(4);
  const [totalDeAlojamientos, setTotalDeAlojamientos] = useState(0);
  const [isLoading, setIsLoading] = useState(false);
  const [todosLosAlojamientos, setTodosLosAlojamientos] = useState([])

  const delay = (ms) => new Promise(resolve => setTimeout(resolve, ms));

  const fetchAlojamientos = async () => {
    setIsLoading(true);
    const filtrosCompletos = {
      ...filtros,
      page: currentPage,
      limit,
    };
  
    try {
      const alojamientosConPagindo = await getAllAccommodations(filtrosCompletos);
      setAlojamientos(alojamientosConPagindo);
      const alojamientosSinPagindo = await getAllAccommodations({ ...filtros});
      setTodosLosAlojamientos(alojamientosSinPagindo)
      setTotalDeAlojamientos(alojamientosSinPagindo.length); 
    } catch (err) {
      console.error("Error al obtener alojamientos:", err);
    } finally {
      setIsLoading(false);
    }
  };

  const filtradoPor = (filtrosParametro) => {
    let filtrosAux = { ...filtros} // copia de los filtros actuales
    // agrego los filtros que vienen como parametro a mis filtros, recorriendolos
    // Si el filtro es null no se agrega
    for (let propiedad in filtrosParametro) {
        //filtrosAux[propiedad] = filtrosParametro[propiedad]
      if (filtrosParametro[propiedad] !== null) {
        filtrosAux[propiedad] = filtrosParametro[propiedad];
      } else {
        delete filtrosAux[propiedad];
      }
    }

    setFiltros(filtrosAux);
    setCurrentPage(1); // resetear página
  };

  // Llama automáticamente a la API si cambian filtros o página
  useEffect(() => {
    fetchAlojamientos();
  }, [filtros, currentPage]);

  const resetearFiltros = () => {
    setFiltros({});
    setCurrentPage(1);
  };

  const getAlojamientoPorId = (id) => {
  return alojamientos.find(a => a.id === id);
  };

  return (
    <FiltrosContext.Provider value={{
      filtros,
      setFiltros,
      filtradoPor,
      alojamientos,
      todosLosAlojamientos,
      currentPage,
      setCurrentPage,
      totalDeAlojamientos,
      limit,
      isLoading,
      resetearFiltros,
      getAlojamientoPorId
    }}>
      {children}
    </FiltrosContext.Provider>
  );
};