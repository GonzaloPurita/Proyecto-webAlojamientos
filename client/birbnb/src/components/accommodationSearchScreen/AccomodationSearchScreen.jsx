import AccomodationSearch from "./accomodationSearch/AccomodationSearch.jsx";
import AccommodationSearchBar from "../accommodationSearchBar/AccommodationSearchBar.jsx";
import { getAllAccommodations } from "../../services/accommodationServices.js";
import "./AccomodationSearchScreen.css";
import { useEffect, useState } from "react";
import alojamientosMocks from "../../mocks/alojamientos.js";

function AccomodationSearchScreen() {
    const[alojamientos, setAlojamientos] = useState([]);
    const[filtros, setFiltros] = useState(null);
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
      let filtrosAux = { ...filtros} // Nuevo puntero copia de mis filtros
      
      // Agrego o modifico el atributo del filtro a agregar como atributo de mis filtros
      for(let filtro in filtrosParametro) {
        filtrosAux[filtro] = filtrosParametro[filtro]
      }
      
      // Actualizo mis filtros
      setFiltros(filtrosAux)
    }
    
    useEffect(() => {
      const findData = async () => {
        try {
          const alojamientosData = await getAllAccommodations(filtros)
          setAlojamientos(alojamientosData)
        } catch (err) {
          console.error(err); //TODO: Error handler?
        } finally {
          console.log("Spinner"); //TODO: Spinner
        }
      }

      findData();
    }, [filtros]);
    
  return (
    <div className="accomodation-search-screen">
      <AccommodationSearchBar filtradoPor={filtradoPor}/>
      <AccomodationSearch alojamientos={alojamientos} filtradoPor={filtradoPor}/> 
    </div>
  );
}

export default AccomodationSearchScreen