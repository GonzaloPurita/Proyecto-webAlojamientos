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
      console.log("Filtros actuales: ", filtros);
      let filtrosAux = { ...filtros} // Nuevo puntero copia de mis filtros (copia de los filtros actuales)
      
      // agrego los filtros que vienen como parametro a mis filtros, recorriendo
      // Si el filtro es null no lo agrego
      for(let propiedad in filtrosParametro) {
        filtrosAux[propiedad] = filtrosParametro[propiedad]
      }
      
      setFiltros(filtrosAux)
    }
    
    // ejecuta cada vez que se actualizan los filtros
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