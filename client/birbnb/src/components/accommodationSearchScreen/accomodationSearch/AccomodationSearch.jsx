import "./AccomodationSearch.css";
import { Slider, Input } from "antd";
import PopularFilters from "./popularFilters/PopularFilters.jsx";
import { Pagination } from "antd";
import AccommodationCarouselHorizontal from "../../accommodationCarousel/AccommodationCarouselHorizontal.jsx";
import { useState, useEffect } from "react";
import { Spinner } from "react-bootstrap";

function AccomodationSearch({ alojamientos, filtradoPor, cantAlojamientos, isLoading, AlojamientosConPrecios }) {
  const [filtros, setFiltros] = useState({
    caracteristicas: null,
    coordenadas: {
      latitud: null,
      longitud: null
    }
  });

  //logica para el paginado
  const [currentPage, setCurrentPage] = useState(1);
  const alojamientosPorPagina = 4;
  const indexInicio = (currentPage - 1) * alojamientosPorPagina;
  const indexFin = indexInicio + alojamientosPorPagina;
  const alojamientosPagina = alojamientos.slice(indexInicio, indexFin);
  useEffect(() => {
    setCurrentPage(1); // se vuelve a la primera pagina cuando aplicamos nuevos filtros
  }, [alojamientos]);


  const precioMinimo = AlojamientosConPrecios.alojamientoConMenorPrecio.precioPorNoche
  const precioMaximo = AlojamientosConPrecios.alojamientoConMayorPrecio.precioPorNoche


  const filtrar = (filtro) => {
    // Guardo en filtrosAux las propiedades de mis filtros actuales y las propiedades del filtro a agregar
    let filtrosAux = { ...filtros, ...filtro };

    setFiltros(filtrosAux)
    filtradoPor(filtrosAux)
  }

  const handleChangeLatitud = (event) => {
    let ubiAGuardar = {
      latitud: event.target.value,
      longitud: filtros.coordenadas.longitud
    }
    filtrar({ coordenadas: ubiAGuardar })
  }

  const handleChangeLongitud = (event) => {
    let ubiAGuardar = {
      latitud: filtros.coordenadas.latitud,
      longitud: event.target.value
    }
    filtrar({ coordenadas: ubiAGuardar })
  }

  const handleChangeSlider = (event) => {
    filtrar({ rangoPrecios: event })
  }

  return (
    <>
      <div className="accomodation-search-container">
        <aside className="filters-container">
          <h3>Filtrar por</h3>
          <hr className="division-filter-line" />
          <h4>Tu presupuesto (por noche)</h4>
          <h5>${precioMinimo} - ${precioMaximo} +</h5>
          <div className="slider-container">
            <div className="slider-input-container">
              <Slider className="accommodation-search-price-slider"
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
            <h4>Ubicación</h4>
            <Input placeholder="-51.745560" className="ubicacion-input" onChange={handleChangeLatitud} />
            <Input placeholder="-58.746309" className="ubicacion-input" onChange={handleChangeLongitud} />
          </div>
        </aside>
        <div className="accomodation-search-results-container">
          <div className="sort-button">
            <span className="icon">⬍</span>
            <span className="text">Ordenar por: Favoritos para grupos</span>
            <span className="dropdown-icon">⮟</span>
          </div>
          <h4 className="search-results-quantity">{cantAlojamientos} alojamientos encontrados...</h4>
          <div className="accomodation-pagination-container">
            {isLoading ? ( // cuando está cargando muestra un spinner
              <div><Spinner /></div>
            ) : alojamientos.length === 0 ? ( // si no hay alojamientos muestra un mensaje
              <div style={{ marginLeft: "20px" }}>No se encontraron alojamientos.</div>
            ) : ( // sino muestra los alojamientos encontrados
              <AccommodationCarouselHorizontal alojamientos={alojamientosPagina} />
            )}
            <Pagination
              current={currentPage}
              pageSize={alojamientosPorPagina}
              total={alojamientos.length}
              onChange={(page) => setCurrentPage(page)}
            />
          </div>
        </div>
      </div>
    </>
  );
}
export default AccomodationSearch;
