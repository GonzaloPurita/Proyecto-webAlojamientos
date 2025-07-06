import "./SideSearchBar.css";
import { FaAngleLeft  } from "react-icons/fa"
import SideFilteredSearch from "./SideFilteredSearch.jsx";

function SideSearchBar({ isOpen, onClose }) {
  return (
    <div className={`side-search-bar ${isOpen ? "open" : ""}`}>
      <button className="close-button" onClick={onClose}>
        <FaAngleLeft />
      </button>
      <div className="content">
        <SideFilteredSearch/>
      </div>
      {/*<aside className="filters-container">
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
          <AccommodationMap alojamientos = {todosLosAlojamientos}/>
        </div>
      </aside>*/}
    </div>
  );
}

export default SideSearchBar;