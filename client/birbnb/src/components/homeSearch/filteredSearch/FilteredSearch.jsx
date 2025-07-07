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
import { obtenerFechasOcupadas } from "../../../services/accommodationServices.js"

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
  const [cambioResolucion, setcambioResolucion] = useState(false);
  const { isLoading, cargarFechas } = useMisReservasContext()

  let fechasOcupadas = []

  useEffect(() => {
    const handleResize = () => {
      const changeResolution = window.innerWidth <= 1100;
      if (changeResolution !== cambioResolucion) {
        setcambioResolucion(changeResolution);
      }
    };

    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, [cambioResolucion]); 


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

  fechasOcupadas = obtenerFechasOcupadas(null)
  const disabledDate = (current) => {
    return fechasOcupadas.some(fecha => current.isSame(fecha, 'day'))
  }

return (
  <form className='filtered-search-container' onSubmit={handleSubmit}>
    {cambioResolucion ? (
      <>
        {(
          <div className="filtered-search-expanded">
            <div className="filtered-search-locationBox">
              <SearchBox
                theme={{ variables: { borderRadius: '8px', minWidth: '20px' } }}
                placeholder='Ubicación'
                accessToken='pk.eyJ1Ijoib3NvZWYiLCJhIjoiY21icGZuOTY4MDRibzJrcTQ0dzZjY2FrZyJ9.EP9fmcdY71yIew2yVbw3Jw'
                value={typeof ubicacion === 'string' ? ubicacion : armadoDeUbicacion({ ubicacion })}
                onRetrieve={(res) => { handleUbicacionOnChange(res) }}
              />
            </div>

            <div className="filtered-search-element">
              <FaCalendarDay className="fa-icons" />
              <DatePicker.RangePicker
                placeholder={["Desde", "Hasta"]}
                suffixIcon={null}
                disabledDate={disabledDate}
                value={fechas}
                onChange=
                {(values) => setFechas(values)}
                                onKeyDown={(e) => {
                  const allowedKeys = ['Backspace', 'Tab', 'ArrowLeft', 'ArrowRight', 'Delete'];
                  const isNumberKey = /^[0-9]$/.test(e.key);

                  if (!isNumberKey && !allowedKeys.includes(e.key)) {
                    e.preventDefault();
                  }
                }}
                onPaste={(e) => {
                  const paste = (e.clipboardData || window.clipboardData).getData('text');
                  if (!/^\d+$/.test(paste)) {
                    e.preventDefault(); 
                  }
                }}
                style={{ width: '100%' }}
              />
            </div>

            <div className="filtered-search-element">
              <FaMale className="fa-icons" />
              <InputNumber
                min={1}
                placeholder="Huéspedes"
                value={cantHuespedes}
                onChange={(value) => {
                  if (typeof value === 'number' && !isNaN(value)) {
                    setHuespedes(value);
                  }
                }}
                onKeyDown={(e) => {
                  const allowedKeys = ['Backspace', 'Tab', 'ArrowLeft', 'ArrowRight', 'Delete'];
                  const isNumberKey = /^[0-9]$/.test(e.key);

                  if (!isNumberKey && !allowedKeys.includes(e.key)) {
                    e.preventDefault();
                  }
                }}
                onPaste={(e) => {
                  const paste = (e.clipboardData || window.clipboardData).getData('text');
                  if (!/^\d+$/.test(paste)) {
                    e.preventDefault(); // bloqueamos pegar letras o símbolos
                  }
                }}
                style={{ width: '100%' }}
              />
            </div>
            <button className='filtered-search-button' type="submit">
              <FaSearch />
            </button>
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
            disabledDate={disabledDate}
            onChange={(values) => setFechas(values)}
            onKeyDown={(e) => {
              const allowedKeys = ['Backspace', 'Tab', 'ArrowLeft', 'ArrowRight', 'Delete'];
              const isNumberKey = /^[0-9]$/.test(e.key);

              if (!isNumberKey && !allowedKeys.includes(e.key)) {
                e.preventDefault(); 
              }
            }}
            onPaste={(e) => {
              const paste = (e.clipboardData || window.clipboardData).getData('text');
              if (!/^\d+$/.test(paste)) {
                e.preventDefault(); 
              }
            }}
          />
        </div>

        <div className="filtered-search-element">
          <FaMale className="fa-icons" />
              <InputNumber
                min={1}
                placeholder="Huéspedes"
                value={cantHuespedes}
                onChange={(value) => {
                  if (typeof value === 'number' && !isNaN(value)) {
                    setHuespedes(value);
                  }
                }}
                onKeyDown={(e) => {
                  const allowedKeys = ['Backspace', 'Tab', 'ArrowLeft', 'ArrowRight', 'Delete'];
                  const isNumberKey = /^[0-9]$/.test(e.key);

                  if (!isNumberKey && !allowedKeys.includes(e.key)) {
                    e.preventDefault(); // bloqueamos letras o símbolos
                  }
                }}
                onPaste={(e) => {
                  const paste = (e.clipboardData || window.clipboardData).getData('text');
                  if (!/^\d+$/.test(paste)) {
                    e.preventDefault(); // bloqueamos pegar letras o símbolos
                  }
                }}
                style={{ width: '100%' }}
              />
        </div>

        <button className='filtered-search-button' type="submit">Buscar</button>
      </>
    )}
  </form>
);

}

export default FilteredSearch