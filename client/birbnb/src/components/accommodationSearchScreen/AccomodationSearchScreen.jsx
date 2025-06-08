import AccomodationSearch from "./accomodationSearch/AccomodationSearch.jsx";
import AccommodationSearchBar from "../accommodationSearchBar/AccommodationSearchBar.jsx";
import { getAllAccommodations } from "../../services/accommodationServices.js";
import "./AccomodationSearchScreen.css";
import { useEffect, useState } from "react";
import alojamientosMocks from "../../mocks/alojamientos.js";
import { Spinner } from "react-bootstrap";

function AccomodationSearchScreen() {
    const[alojamientos, setAlojamientos] = useState([]);
    const[filtros, setFiltros] = useState(null);
    const [isLoading, setIsLoading] = useState(false);
    

    /*
    filtros {
      ubicacion: "sdaddsa"
      cantHuespedes: "10"
      fechaInicio
      fechaFin
    }
    */

    const filtradoPor = (filtrosParametro) => {
      // Traigo mis filtros
      let filtrosAux = { ...filtros} // Nuevo puntero copia de mis filtros (copia de los filtros actuales)
      
      // agrego los filtros que vienen como parametro a mis filtros, recorriendo
      // Si el filtro es null no lo agrego
      for(let propiedad in filtrosParametro) {
        filtrosAux[propiedad] = filtrosParametro[propiedad]
      }
      setFiltros(filtrosAux)
    }
    
    const [AlojamientosConPrecios, setAlojamientosConPrecios] = useState({
      alojamientoConMenorPrecio: null,
      alojamientoConMayorPrecio: null
    });
    const [preciosCargados, setPreciosCargados] = useState(false);

    useEffect(() => {
      const findDataToShow = async () => {
        try {
          const alojamientosData = await getAllAccommodations()
          const alojamientoConMenorPrecio = alojamientosData.reduce((alojamientoConMenorPrecio, alojamiento) => {
            return alojamiento.precioPorNoche < alojamientoConMenorPrecio.precioPorNoche ? alojamiento : alojamientoConMenorPrecio;
          })
          const alojamientoConMayorPrecio = alojamientosData.reduce((alojamientoConMayorPrecio, alojamiento) => {
            return alojamiento.precioPorNoche > alojamientoConMayorPrecio.precioPorNoche ? alojamiento : alojamientoConMayorPrecio;
          })
          setAlojamientosConPrecios({
            alojamientoConMenorPrecio,
            alojamientoConMayorPrecio
          })
        } catch (err) {
          console.error(err); //TODO: Error handler?
        }
        finally {
          setPreciosCargados(true);
        }
      }
      
      findDataToShow();
    }, []);
    
    const [cantAlojamientos, setCantAlojamientos] = useState(0);
    // ejecuta cada vez que se actualizan los filtros
    useEffect(() => {
      const findData = async () => {
        setIsLoading(true);
        try {
          const alojamientosData = await getAllAccommodations(filtros)
          setCantAlojamientos(alojamientosData.length)
          setAlojamientos(alojamientosData)
        } catch (err) {
          console.error(err); //TODO: Error handler?
        } finally {
          setIsLoading(false);
        }
      }

      findData();
    }, [filtros]);
    
  return ( // antes de retornar la vista, esperamos con un spinner a que se carguen los datos de findDataToShow
    <div className="accomodation-search-screen">
      {!preciosCargados ? (
      <div style={{ display: "flex", justifyContent: "center", marginTop: "2rem" }}>
        <Spinner />
      </div>
    ) : (
      <>
        <AccommodationSearchBar filtradoPor={filtradoPor}/>
          <AccomodationSearch
            alojamientos={alojamientos}
            filtradoPor={filtradoPor}
            cantAlojamientos={cantAlojamientos}
            isLoading={isLoading}
            AlojamientosConPrecios={AlojamientosConPrecios}
          />
        </>
      )}
    </div>
  );
}

export default AccomodationSearchScreen