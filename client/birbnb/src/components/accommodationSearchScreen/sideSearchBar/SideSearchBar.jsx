import "./SideSearchBar.css";
import { FaAngleLeft } from "react-icons/fa";
import SideFilteredSearch from "./SideFilteredSearch.jsx";
import { useFiltrosContext } from "../../../store/FiltrosContext.jsx";
import { useState, useEffect } from "react";
import PopularFilters from "../accomodationSearch/popularFilters/popularFilters.jsx";
import { Slider } from "antd";

function SideSearchBar({ AlojamientosConPrecios, isOpen, onClose }) {
  const { filtradoPor, filtros } = useFiltrosContext();

  const precioMinimo = AlojamientosConPrecios.alojamientoConMenorPrecio.precioPorNoche;
  const precioMaximo = AlojamientosConPrecios.alojamientoConMayorPrecio.precioPorNoche;

  const filtrar = (nuevoFiltro) => {
    filtradoPor(nuevoFiltro);
  };

  const handleChangeSlider = (event) => {
    filtrar({ rangoPrecios: event });
  };

  // Estado para la posición de la barra
  const [leftOffset, setLeftOffset] = useState(-300);

  const handleSubmit = (e) => {
    e.preventDefault();
    // cerramos la barra lateral
    onClose();
  };

  // Solo mantener el efecto que sincroniza la posición con isOpen
  useEffect(() => {
    setLeftOffset(isOpen ? 0 : -300);
  }, [isOpen]);

  return (
    <div
      className={`side-search-bar ${isOpen ? "open" : ""}`}
      style={{ left: `${leftOffset}px` }}
    >
      <div className="side-top-line">
        <h3>Filtrar por</h3>
        <button className="close-button" onClick={onClose}>
          <FaAngleLeft />
        </button>
      </div>
      <div className="content">
        <SideFilteredSearch />
      </div>
      <aside className="">
        <hr className="" />
        <h4>Tu presupuesto (por noche)</h4>
        <h5>
          ${filtros.rangoPrecios ? filtros.rangoPrecios[0] : precioMinimo} - $
          {filtros.rangoPrecios ? filtros.rangoPrecios[1] : precioMaximo}
        </h5>
        <div className="">
          <div className="">
            <Slider
              className=""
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
        <hr className="" />
      </aside>
      <button
        className="side-search-button"
        type="submit"
        onClick={handleSubmit}
      >
        Buscar
      </button>
    </div>
  );
}

export default SideSearchBar;
