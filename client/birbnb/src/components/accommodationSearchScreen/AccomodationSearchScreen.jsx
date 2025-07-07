import AccomodationSearch from "./accomodationSearch/AccomodationSearch.jsx";
import AccommodationSearchBar from "../accommodationSearchBar/AccommodationSearchBar.jsx";
import { getAllAccommodations } from "../../services/accommodationServices.js";
import SideSearchBar from "./sideSearchBar/SideSearchBar.jsx";
import "./AccomodationSearchScreen.css";
import { useEffect, useState } from "react";
import { Spinner } from "react-bootstrap";
import { FaSlidersH } from "react-icons/fa";
import { useFiltrosContext } from "../../store/FiltrosContext.jsx";
import LoadingWrapper from "../loadingWrapper/LoadingWrapper.jsx"

function AccomodationSearchScreen() {
  const [AlojamientosConPrecios, setAlojamientosConPrecios] = useState({
    alojamientoConMenorPrecio: null,
    alojamientoConMayorPrecio: null,
  });
  const [preciosCargados, setPreciosCargados] = useState(false);
  const [cambioResolucion, setcambioResolucion] = useState(false);
  const [showSideBar, setShowSideBar] = useState(false);

  useEffect(() => {
    const handleResize = () => {
      const changeResolution = window.innerWidth <= 1100;
      if (changeResolution !== cambioResolucion) { 
        setcambioResolucion(changeResolution);
      }
    };

    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, [cambioResolucion]);

  useEffect(() => {
    const findDataToShow = async () => {
      try {
        const alojamientosData = await getAllAccommodations();
        const alojamientoConMenorPrecio = alojamientosData.reduce(
          (alojamientoConMenorPrecio, alojamiento) => {
            return alojamiento.precioPorNoche <
              alojamientoConMenorPrecio.precioPorNoche
              ? alojamiento
              : alojamientoConMenorPrecio;
          }
        );
        const alojamientoConMayorPrecio = alojamientosData.reduce(
          (alojamientoConMayorPrecio, alojamiento) => {
            return alojamiento.precioPorNoche >
              alojamientoConMayorPrecio.precioPorNoche
              ? alojamiento
              : alojamientoConMayorPrecio;
          }
        );
        setAlojamientosConPrecios({
          alojamientoConMenorPrecio,
          alojamientoConMayorPrecio,
        });
      } catch (err) {
        console.error(err); //TODO: Error handler
      } finally {
        setPreciosCargados(true);
      }
    };

    findDataToShow();
  }, []); // se ejecuta una sola vez cuando el componente se monta

  return (
    // antes de retornar la vista, esperamos con un spinner a que se carguen los datos de findDataToShow
    <div className="accomodation-search-screen">
      {!preciosCargados ? (
        <div
          style={{
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            marginTop: "14rem",
          }}
        >
          <LoadingWrapper mensaje="Cargando búsqueda..."/>
        </div>
      ) : (
        <>
          {cambioResolucion ? (
            // si la resolucio es menor a 1100px
            <>
              <div className="filtered-search-component"> </div>
              <hr className="division-line" />
              <div className="contenedor-accomodation-search">
                <AccomodationSearch AlojamientosConPrecios={AlojamientosConPrecios} />
              </div>
            </>
          ) : (
            // si la resolucion es mayor a 1100px
            <>
              <div className="accomodation-search-bar-container">
                <AccommodationSearchBar />
              </div>
              <div className="contenedor-accomodation-search">
                <AccomodationSearch
                  AlojamientosConPrecios={AlojamientosConPrecios}
                />
              </div>
            </>
          )}
        </>
      )}
    </div>
  );
}

export default AccomodationSearchScreen;
