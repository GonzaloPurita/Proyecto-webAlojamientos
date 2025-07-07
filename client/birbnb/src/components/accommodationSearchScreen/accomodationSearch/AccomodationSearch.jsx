import "./AccomodationSearch.css";
import { Slider, Input } from "antd";
import PopularFilters from "./popularFilters/popularFilters.jsx";
import { Pagination } from "antd";
import { useState, useEffect } from "react";
import AccommodationCarouselHorizontal from "../../accommodationCarousel/AccommodationCarouselHorizontal.jsx";
import { Spinner } from "react-bootstrap";
import { useFiltrosContext } from "../../../store/FiltrosContext.jsx";
import PaginacionCarouselHorizontal from "./PaginacionCarouselHorizontal.jsx";
import { FaSlidersH } from "react-icons/fa";
import SideSearchBar from "../sideSearchBar/SideSearchBar.jsx";
import AccommodationMap from "../accommodationMap/AccommodationMap.jsx";

const limit = 4;

function AccomodationSearch({ AlojamientosConPrecios }) {
  const {
    alojamientos,
    todosLosAlojamientos,
    currentPage,
    setCurrentPage,
    totalDeAlojamientos,
    isLoading,
    filtradoPor,
  } = useFiltrosContext();

  const [cambioResolucion, setcambioResolucion] = useState(false);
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

  const precioMinimo =
    AlojamientosConPrecios.alojamientoConMenorPrecio.precioPorNoche;
  const precioMaximo =
    AlojamientosConPrecios.alojamientoConMayorPrecio.precioPorNoche;

  const filtrar = (nuevoFiltro) => {
    filtradoPor(nuevoFiltro);
  };

  const [ordenPrecio, setOrdenPrecio] = useState(null); // null || desc || asc
  const TYPE_SORT = {
    ASC_SORT: 0,
    DESC_SORT: 1,
    NONE_SORT: null,
  };

  const togglePriceSort = () => {
    let nuevoOrden;
    if (ordenPrecio === TYPE_SORT.NONE_SORT) {
      nuevoOrden = TYPE_SORT.DESC_SORT;
    } else if (ordenPrecio === TYPE_SORT.DESC_SORT) {
      nuevoOrden = TYPE_SORT.ASC_SORT;
    } else {
      nuevoOrden = TYPE_SORT.NONE_SORT;
    }
    console.log("Valor: " + nuevoOrden);
    setOrdenPrecio(nuevoOrden);
    filtradoPor({ ordenPorPrecio: nuevoOrden });
    setCurrentPage(1);
  };

  const handleChangeLatitud = (event) => {
    filtrar({
      coordenadas: {
        latitud: event.target.value,
        longitud: null, // vas a tener que mantener este estado si querés el otro valor también
      },
    });
  };

  const handleChangeLongitud = (event) => {
    filtrar({
      coordenadas: {
        latitud: null,
        longitud: event.target.value,
      },
    });
  };
  const [showSideBar, setShowSideBar] = useState(false);
  const handleChangeSlider = (event) => {
    filtrar({ rangoPrecios: event });
  };

  if (!cambioResolucion)
    return (
      <div className="accomodation-search-container">
        <aside className="filters-container">
          <h3>Filtrar por</h3>
          <hr cla sName="division-filter-line" />
          <h4>Tu presupuesto (por noche)</h4>
          <h5>
            ${precioMinimo} - ${precioMaximo} +
          </h5>
          <div className="slider-container">
            <div className="slider-input-container">
              <Slider
                className="accommodation-search-price-slider"
                range
                draggableTrack
                defaultValue={[precioMinimo, precioMaximo]}
                min={precioMinimo}
                max={precioMaximo}
                step={10}
                onAfterChange={handleChangeSlider}
              />
            </div>
          </div>
          <hr className="division-filter-line" />
          <div>
            <h4>Filtros Populares</h4>
            <PopularFilters filtrar={filtrar} />
          </div>
          <hr className="division-filter-line" />
          <div className="ubicacion-input-container">
            <AccommodationMap alojamientos={todosLosAlojamientos} />
          </div>
        </aside>

        <div className="accomodation-search-results-container">
          <div className="sort-button" onClick={togglePriceSort}>
            <span className="icon">⬍</span>
            <span className="text">Ordenar por: Precio</span>
            <span className="dropdown-icon">
              {ordenPrecio === TYPE_SORT.NONE_SORT && "⬌"}
              {ordenPrecio === TYPE_SORT.ASC_SORT && "⬆"}
              {ordenPrecio === TYPE_SORT.DESC_SORT && "⬇"}
            </span>
          </div>

          <h4 className="search-results-quantity">
            {totalDeAlojamientos} alojamientos encontrados...
          </h4>

          <div className="accomodation-pagination-container">
            {isLoading ? ( // cuando está cargando muestra un spinner
              <div>
                <Spinner />
              </div>
            ) : alojamientos.length === 0 ? ( // si no hay alojamientos muestra un mensaje
              <div style={{ marginLeft: "20px" }}>
                No se encontraron alojamientos.
              </div>
            ) : (
              // sino muestra los alojamientos encontrados
              <AccommodationCarouselHorizontal alojamientos={alojamientos} />
            )}

            <PaginacionCarouselHorizontal
              currentPage={currentPage}
              setCurrentPage={setCurrentPage}
              total={totalDeAlojamientos}
              limit={limit}
            />
          </div>
        </div>
      </div>
    );
  else
    return (
      <div className="accomodation-search-container">
        <div className="accommodation-search-filters">
        
          <button className="buscar-toggle-button" onClick={() => setShowSideBar(true)}>
            <FaSlidersH className="icono-filtros" />
            <span className="texto-filtros">Filtros</span>
          </button>

            <SideSearchBar AlojamientosConPrecios={AlojamientosConPrecios} isOpen={showSideBar} onClose={() => setShowSideBar(false)} />
          
          <div
            className={`sort-button ${
              cambioResolucion ? "sort-button-tablet" : ""
            }`}
            onClick={togglePriceSort}
          >
            <span className="icon">⬍</span>
            <span className="text">Ordenar por: Precio</span>
            <span className="dropdown-icon">
              {ordenPrecio === TYPE_SORT.NONE_SORT && "⬌"}
              {ordenPrecio === TYPE_SORT.ASC_SORT && "⬆"}
              {ordenPrecio === TYPE_SORT.DESC_SORT && "⬇"}
            </span>
          </div>
        </div>
        <div className="accomodation-pagination-container">
          {isLoading ? ( // cuando está cargando muestra un spinner
            <div>
              <Spinner />
            </div>
          ) : alojamientos.length === 0 ? ( // si no hay alojamientos muestra un mensaje
            <div style={{ marginLeft: "20px" }}>
              No se encontraron alojamientos.
            </div>
          ) : (
            // sino muestra los alojamientos encontrados
            <AccommodationCarouselHorizontal alojamientos={alojamientos} />
          )}

          <PaginacionCarouselHorizontal
            currentPage={currentPage}
            setCurrentPage={setCurrentPage}
            total={totalDeAlojamientos}
            limit={limit}
          />
        </div>
      </div>
    );
}

export default AccomodationSearch;
