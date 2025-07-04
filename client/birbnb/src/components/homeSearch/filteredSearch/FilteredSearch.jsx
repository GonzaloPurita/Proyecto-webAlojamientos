import { DatePicker } from 'antd'
import { InputNumber } from 'antd'
import './FilteredSearch.css'
import { FaMapMarkerAlt, FaCalendarDay, FaMale, FaSearch } from "react-icons/fa"
import { useNavigate } from 'react-router-dom'
import { useState, useEffect } from 'react'
import findLocationByMapBox from "../../../services/mapBoxService.js"
import { SearchBox } from '@mapbox/search-js-react';
import { useFiltrosContext } from "../../../store/FiltrosContext.jsx";
import dayjs from 'dayjs';
import { useMisReservasContext } from '../../../store/MisReservasContext.jsx'


const armadoDeUbicacion = (filtros) => {
  
  if (typeof filtros !== 'object' || filtros === null) return '';
  if (typeof filtros.ubicacion !== 'object' || filtros.ubicacion === null) return '';

  return filtros.ubicacion.altura? 
        (filtros.ubicacion.calle + filtros.ubicacion.altura) : 
        (filtros.ubicacion.calle? filtros.ubicacion.calle : (filtros.ubicacion.ciudad? filtros.ubicacion.ciudad : filtros.ubicacion.pais? filtros.ubicacion.pais : ''))
}

function FilteredSearch() {
  const { filtros, filtradoPor } = useFiltrosContext();
  const navigate = useNavigate();
  const [ubicacion, setUbicacion] = useState(armadoDeUbicacion(filtros));
  // la idea es rearmar el string de la ubicacion para que aparezca en la barra de busqueda
  const [fechas, setFechas] = useState(filtros.fechas ? filtros.fechas.map(f => dayjs(f)) : []);
  const [cantHuespedes, setHuespedes] = useState(filtros.cantHuespedes || null);
  const [mostrarFiltros, setMostrarFiltros] = useState(false);
  const [esMobile, setEsMobile] = useState(false);
  const { isLoading, cargarFechas } = useMisReservasContext()

  useEffect(() => {
    const handleResize = () => {
      setEsMobile(window.innerWidth <= 1100);
    };
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const handleSubmit = (e) => {

    e.preventDefault()


    filtradoPor({
      ubicacion: ubicacion ? ubicacion : null,
      fechas: fechas ? fechas.map(f => f.toISOString()) : null,
      cantHuespedes: cantHuespedes,
    })

    // cargarFechas(fechas[0].$d,fechas[1].$d)

    navigate('/accommodationSearch');
  };

  const handleUbicacionOnChange = (res) => {
    const lugar = res;

    const nuevaCiudad = lugar.features[0]?.properties?.context?.place?.name ?? null;
    const nuevaCalle = lugar.features[0]?.properties?.context?.street?.name ?? null;
    const nuevaAltura = lugar.features[0]?.properties?.context?.address?.address_number ?? null;

    const nuevaUbi = {
      pais: lugar.features[0]?.properties?.context?.country?.name ?? null,
      ciudad: nuevaCiudad,
      calle: nuevaCalle,
      altura: nuevaAltura
    };


    if (lugar) {
      setUbicacion(nuevaUbi);
    }
  };

return (
  <form className='filtered-search-container' onSubmit={handleSubmit}>
    {esMobile ? (
      <>
        {/* Topbar con botón de filtros y botón de búsqueda SIEMPRE visibles */}
        <div className="filtered-search-topbar">
          <button
            type="button"
            className="filtered-toggle-button"
            onClick={() => setMostrarFiltros(!mostrarFiltros)}
          >
            Filtros
          </button>

          <button className='filtered-search-button' type="submit">
            <FaSearch />
          </button>
        </div>

        {/* Filtros visibles solo si mostrarFiltros es true */}
        {mostrarFiltros && (
          <div className="filtered-search-expanded">
            <div className="filtered-search-locationBox">
              <SearchBox
                theme={{ variables: { borderRadius: '8px', minWidth: '20px' } }}
                placeholder='Ubicación'
                accessToken='pk.eyJ1Ijoib3NvZWYiLCJhIjoiY21icGZuOTY4MDRibzJrcTQ0dzZjY2FrZyJ9.EP9fmcdY71yIew2yVbw3Jw'
                value={armadoDeUbicacion(filtros)}
                onRetrieve={(res) => { handleUbicacionOnChange(res) }}
              />
            </div>

            <div className="filtered-search-element">
              <FaCalendarDay className="fa-icons" />
              <DatePicker.RangePicker
                placeholder={["Desde", "Hasta"]}
                suffixIcon={null}
                value={fechas}
                onChange=
                {
                  (values) => setFechas(values)
                    
                }
              />
            </div>

            <div className="filtered-search-element">
              <FaMale className="fa-icons" />
              <InputNumber
                min={1}
                placeholder="Huéspedes"
                value={cantHuespedes}
                onChange={(value) => setHuespedes(value)}
              />
            </div>
          </div>
        )}
      </>
    ) : (
      <>
        {/* Vista escritorio: sin cambios */}
        <div className="filtered-search-locationBox">
          <SearchBox
            theme={{ variables: { borderRadius: '8px', minWidth: '20px' } }}
            placeholder='Ubicación'
            accessToken='pk.eyJ1Ijoib3NvZWYiLCJhIjoiY21icGZuOTY4MDRibzJrcTQ0dzZjY2FrZyJ9.EP9fmcdY71yIew2yVbw3Jw'
            value={armadoDeUbicacion(filtros)}
            onRetrieve={(res) => { handleUbicacionOnChange(res) }}
          />
        </div>

        <div className="filtered-search-element">
          <FaCalendarDay className="fa-icons" />
          <DatePicker.RangePicker
            placeholder={["Desde", "Hasta"]}
            suffixIcon={null}
            value={fechas}
            onChange={(values) => setFechas(values)}
          />
        </div>

        <div className="filtered-search-element">
          <FaMale className="fa-icons" />
          <InputNumber
            min={1}
            placeholder="Huéspedes"
            value={cantHuespedes}
            onChange={(value) => setHuespedes(value)}
          />
        </div>

        <button className='filtered-search-button' type="submit">Buscar</button>
      </>
    )}
  </form>
);

}

export default FilteredSearch