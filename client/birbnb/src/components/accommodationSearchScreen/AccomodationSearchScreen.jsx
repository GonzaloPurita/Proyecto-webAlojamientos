import AccomodationSearch from "./accomodationSearch/AccomodationSearch.jsx";
import AccommodationSearchBar from "../accommodationSearchBar/AccommodationSearchBar.jsx";
import { getAllAccommodations } from "../../services/accommodationServices.js";
import "./AccomodationSearchScreen.css";
import { useEffect, useState } from "react";
import alojamientosMocks from "../../mocks/alojamientos.js";

function AccomodationSearchScreen() {
    const[alojamientos, setAlojamientos] = useState([]);

    useEffect(() => {
      const findData = async () => {
        try {
          const alojamientosData = await getAllAccommodations()
          console.log("Alojamientos pantalla")
          setAlojamientos(alojamientosData)
        } catch (err) {
          console.error(err); //TODO: Error jandler?
        } finally {
          console.log("Spinner"); //TODO: Spinner
        }
      }

      findData();
    }, []);
    
  return (
    <div className="accomodation-search-screen">
      <AccommodationSearchBar/>
      <AccomodationSearch alojamientos={alojamientos}/> 
    </div>
  );
}

export default AccomodationSearchScreen