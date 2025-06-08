 import "./AccomodationSearch.css";
import { Slider, Input } from "antd";
import PopularFilters from "./popularFilters/PopularFilters.jsx";
import { Pagination } from "antd";
import AccommodationCarouselHorizontal from "../../accommodationCarousel/AccommodationCarouselHorizontal.jsx";
import { useState } from "react";

function AccomodationSearch({alojamientos, filtradoPor}) {
  const [filtros, setFiltros] = useState({
    caracteristicas: null
  });
  /* Representación de filtros
    filtros = {
      caracteristicas: null || ["wifi", "estacionamiento"]
    }
  */

  const filtrar = (filtro) => {
    // Traigo mis filtros
    let filtrosAux = filtros
    
    // Agrego o modifico el atributo del filtro a agregar como atributo de mis filtros
    for(let f in filtro) {
      filtrosAux[f] = filtro[f]
    }
    
    // Actualizo mis filtros

    setFiltros(filtrosAux)
    filtradoPor(filtrosAux)
  }  

  return (
    <>
      <div className="accomodation-search-container">
        <aside className="filters-container">
          <h3>Filtrar por</h3>
          <hr className="division-filter-line" />
          <div>
            <h4>Tu presupuesto (por noche)</h4>
            <h5>$220.000 - $600.000 +</h5>
            <Slider className="accommodation-search-price-slider"
              range
              draggableTrack
              defaultValue={[100, 400]}
              min={0}
              max={1000}
              step={10}
            />
          </div>
          <hr className="division-filter-line" />
          <div>
            <h4>Filtros Populares</h4>
            <PopularFilters filtrar={filtrar} />
          </div>
          <hr className="division-filter-line" />
          <div className="ubicacion-input-container">
            <h4>Ubicación</h4>
            <Input placeholder="-51.745560" className="ubicacion-input" />
            <Input placeholder="-58.746309" className="ubicacion-input" />
          </div>
        </aside>
        <div className="accomodation-search-results-container">
          <div className="sort-button">
            <span className="icon">⬍</span>
            <span className="text">Ordenar por: Favoritos para grupos</span>
            <span className="dropdown-icon">⮟</span>
          </div>
          <h4 className="search-results-quantity">Más de 300...</h4>
          <div className="accomodation-pagination-container">
            <AccommodationCarouselHorizontal alojamientos={alojamientos}/>
            <Pagination/>
          </div>
        </div>
      </div>
    </>
  );
}
export default AccomodationSearch;
