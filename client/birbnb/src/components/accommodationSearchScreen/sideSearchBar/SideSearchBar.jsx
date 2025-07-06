import "./SideSearchBar.css";
import { FaAngleLeft } from "react-icons/fa";
import SideFilteredSearch from "./SideFilteredSearch.jsx";
import { useFiltrosContext } from "../../../store/FiltrosContext.jsx";
import { useState, useEffect } from "react";
import PopularFilters from "../accomodationSearch/popularFilters/popularFilters.jsx";
import { Slider } from "antd";

function SideSearchBar({ AlojamientosConPrecios, isOpen, onClose }) {
  const { setCurrentPage, filtradoPor, filtros } = useFiltrosContext();

  const precioMinimo =
    AlojamientosConPrecios.alojamientoConMenorPrecio.precioPorNoche;
  const precioMaximo =
    AlojamientosConPrecios.alojamientoConMayorPrecio.precioPorNoche;

  const filtrar = (nuevoFiltro) => {
    filtradoPor(nuevoFiltro);
  };

  const [ordenPrecio, setOrdenPrecio] = useState(
    filtros.ordenPorPrecio || null
  );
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
    setOrdenPrecio(nuevoOrden);
    filtradoPor({ ordenPorPrecio: nuevoOrden });
    setCurrentPage(1);
  };

  const handleChangeSlider = (event) => {
    filtrar({ rangoPrecios: event });
  };

  // Sincronizar el estado del ordenamiento con el contexto
  useEffect(() => {
    setOrdenPrecio(filtros.ordenPorPrecio || null);
  }, [filtros.ordenPorPrecio]);

  const [dragging, setDragging] = useState(false);
  const [startX, setStartX] = useState(0);
  const [leftOffset, setLeftOffset] = useState(-300);

  const handleSubmit = (e) => {
    e.preventDefault();

    // Los filtros ya se aplican automáticamente cuando se cambian
    // Solo cerramos la barra lateral
    onClose();
  };

  useEffect(() => {
    const handleMouseMove = (e) => {
      if (!dragging) return;
      const newLeft = Math.min(Math.max(e.clientX - startX, -250), 0);
      setLeftOffset(newLeft);
    };

    const handleMouseUp = () => setDragging(false);

    window.addEventListener("mousemove", handleMouseMove);
    window.addEventListener("mouseup", handleMouseUp);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("mouseup", handleMouseUp);
    };
  }, [dragging, startX]);

  const handleMouseDown = (e) => {
    setDragging(true);
    setStartX(e.clientX - leftOffset);
  };

  useEffect(() => {
    setLeftOffset(isOpen ? 0 : -300);
  }, [isOpen]);

  return (
    <div
      className={`side-search-bar ${isOpen ? "open" : ""}`}
      onMouseDown={handleMouseDown}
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
        <hr cla sName="division-filter-line" />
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
