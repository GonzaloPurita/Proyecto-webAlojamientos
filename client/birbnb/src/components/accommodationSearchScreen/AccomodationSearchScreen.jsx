import AccomodationSearch from "./accomodationSearch/AccomodationSearch.jsx";
import AccommodationSearchBar from "../accommodationSearchBar/AccommodationSearchBar.jsx";
import { getAllAccommodations } from "../../services/accommodationServices.js";
import "./AccomodationSearchScreen.css";
import { useEffect, useState } from "react";
import { Spinner } from "react-bootstrap";
import { useFiltrosContext } from "../../store/FiltrosContext.jsx";

function AccomodationSearchScreen() {
  const { filtros, filtradoPor } = useFiltrosContext();
    const[alojamientos, setAlojamientos] = useState([]);
    const [isLoading, setIsLoading] = useState(false);
    const [AlojamientosConPrecios, setAlojamientosConPrecios] = useState({
      alojamientoConMenorPrecio: null,
      alojamientoConMayorPrecio: null
    });
    const [preciosCargados, setPreciosCargados] = useState(false);
    
    const [totalDeAlojamientos, setTotalDeAlojamientos] = useState(0);
    useEffect(() => {
      const findDataToShow = async () => {
        try {
          const alojamientosData = await getAllAccommodations()
          setTotalDeAlojamientos(alojamientosData.length)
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
          console.error(err); //TODO: Error handler
        }
        finally {
          setPreciosCargados(true);
        }
      }
      
      findDataToShow();
    }, []); // se ejecuta una sola vez cuando el componente se monta
    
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
          console.error(err); //TODO: Error handler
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
        <div className="accomodation-search-bar-container">
          <AccommodationSearchBar/>
        </div>
        <div className="contenedor-accomodation-search">
          <AccomodationSearch
            AlojamientosConPrecios={AlojamientosConPrecios}
            //totalDeAlojamientos={totalDeAlojamientos}
          />
        </div>
        </>
      )}
    </div>
  );
}

export default AccomodationSearchScreen