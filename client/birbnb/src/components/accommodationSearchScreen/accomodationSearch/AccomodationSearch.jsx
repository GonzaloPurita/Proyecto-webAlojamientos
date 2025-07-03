import "./AccomodationSearch.css";
import { Slider, Input } from "antd";
import PopularFilters from "./popularFilters/popularFilters.jsx";
import { Pagination } from "antd";
import { useState } from "react"
import AccommodationCarouselHorizontal from "../../accommodationCarousel/AccommodationCarouselHorizontal.jsx";
import { Spinner } from "react-bootstrap";
import { useFiltrosContext } from "../../../store/FiltrosContext.jsx";
import PaginacionCarouselHorizontal from "./PaginacionCarouselHorizontal.jsx";

import AccommodationMap from "../accommodationMap/AccommodationMap.jsx";

function AccomodationSearch({ AlojamientosConPrecios }) {
  const {
    alojamientos,
    currentPage,
    setCurrentPage,
    totalDeAlojamientos,
    isLoading,
    filtradoPor,
  } = useFiltrosContext();

  const precioMinimo = AlojamientosConPrecios.alojamientoConMenorPrecio.precioPorNoche;
  const precioMaximo = AlojamientosConPrecios.alojamientoConMayorPrecio.precioPorNoche;
  
  const filtrar = (nuevoFiltro) => {
    filtradoPor(nuevoFiltro);
  };

  const [ascendingSort, setAscendingSort] = useState(null) // null sin orden || false descendente || true ascendente

  const togglePriceSort = () => {
    if(ascendingSort === null) 
      setAscendingSort(true)
    if(ascendingSort === true) 
      setAscendingSort(false)
    if(ascendingSort === false)
      setAscendingSort(null)
  }

  const alojamientosOrdenadosPor = 
    ascendingSort === null? 
    alojamientos : ascendingSort === true? 
    [...alojamientos].sort((a1, a2) => a1.precioPorNoche  - a2.precioPorNoche ) : [...alojamientos].sort((a1, a2) => a2.precioPorNoche  - a1.precioPorNoche )
  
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
  
  const handleChangeSlider = (event) => {
    filtrar({ rangoPrecios: event });
  };
  
  return (
    <div className="accomodation-search-container">
      <aside className="filters-container">
        <h3>Filtrar por</h3>
        <hr cla
        sName="division-filter-line" />
        <h4>Tu presupuesto (por noche)</h4>
        <h5>${precioMinimo} - ${precioMaximo} +</h5>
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
              onChange={handleChangeSlider}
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
          <AccommodationMap alojamientos = {alojamientos}/>
        </div>
      </aside>

      <div className="accomodation-search-results-container">
        <div className="sort-button" onClick={togglePriceSort}>
          <span className="icon">⬍</span>
          <span className="text">Ordenar por: Precio</span>
          <span className="dropdown-icon">
            {ascendingSort === null && "⬌" /* flechita horizontal = sin orden */}
            {ascendingSort === true && "⬆" /* flecha hacia arriba = ascendente */}
            {ascendingSort === false && "⬇" /* flecha hacia abajo = descendente */}
          </span>
        </div>

        <h4 className="search-results-quantity">
          {totalDeAlojamientos} alojamientos encontrados...
        </h4>

        <div className="accomodation-pagination-container">
          {isLoading ? ( // cuando está cargando muestra un spinner
            <div><Spinner /></div>
          ) : alojamientos.length === 0 ? ( // si no hay alojamientos muestra un mensaje
            <div style={{ marginLeft: "20px" }}>No se encontraron alojamientos.</div>
          ) : ( // sino muestra los alojamientos encontrados
            <AccommodationCarouselHorizontal alojamientos={alojamientosOrdenadosPor} />
          )}

          <PaginacionCarouselHorizontal
            currentPage={currentPage}
            setCurrentPage={setCurrentPage}
            total={totalDeAlojamientos}
            limit={4}
          />
        </div> 
      </div>
    </div>
    
  );
}

export default AccomodationSearch;