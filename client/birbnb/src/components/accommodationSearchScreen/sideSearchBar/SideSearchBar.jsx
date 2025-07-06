import "./SideSearchBar.css";
import { FaAngleLeft } from "react-icons/fa";
import SideFilteredSearch from "./SideFilteredSearch.jsx";
import { useFiltrosContext } from "../../../store/FiltrosContext.jsx";
import { useState, useEffect} from "react"
import PopularFilters from "../accomodationSearch/popularFilters/popularFilters.jsx";
import { Slider, Input } from "antd";

function SideSearchBar({ AlojamientosConPrecios, isOpen, onClose }) {
  const {
    alojamientos,
    todosLosAlojamientos,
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

  const [ordenPrecio, setOrdenPrecio] = useState(null); // null || desc || asc
  const TYPE_SORT = {
    ASC_SORT : 0,
    DESC_SORT : 1,
    NONE_SORT: null
  }

  const togglePriceSort = () => {
    let nuevoOrden;
    if (ordenPrecio === TYPE_SORT.NONE_SORT) {
      nuevoOrden = TYPE_SORT.DESC_SORT;
    } else if (ordenPrecio === TYPE_SORT.DESC_SORT) {
      nuevoOrden = TYPE_SORT.ASC_SORT;
    } else {
      nuevoOrden = TYPE_SORT.NONE_SORT;
    }
    console.log("Valor: " + nuevoOrden)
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
  
  const handleChangeSlider = (event) => {
    filtrar({ rangoPrecios: event });
  };

  return (
    <div className={`side-search-bar ${isOpen ? "open" : ""}`}>
      <button className="close-button" onClick={onClose}>
        <FaAngleLeft />
      </button>
      <div className="content">
        <SideFilteredSearch />
      </div>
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
      </aside>
    </div>
  );
}

export default SideSearchBar;
