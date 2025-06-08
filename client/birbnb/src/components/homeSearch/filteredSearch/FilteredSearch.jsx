import { DatePicker } from 'antd';
import { InputNumber } from 'antd';
import { Input } from 'antd';
import './FilteredSearch.css'
import { FaMapMarkerAlt  , FaCalendarDay, FaMale } from "react-icons/fa";
import { useNavigate } from 'react-router-dom';
import { useState } from 'react';

function FilteredSearch({ filtradoPor }) {
  const navigate = useNavigate();
  const [destino, setDestino] = useState('');
  const [fechas, setFechas] = useState([]);
  const [cantHuespedes, setHuespedes] = useState(null);

  const handleSubmit = (e) => {
    e.preventDefault()
    filtradoPor({  // le mando los filtros al servicio, o no si no hay filtros
      // destino: destino || null, LO DEJO COMENTADO PORQUE HAY QUE DEFINIR EL PARSEO DEL INPUT A UN PAIS, CIUDAD, DIRECCION
      // fechas: fechas.map(f => f.$d), LO DEJO ASÍ COMENTADO PORQUE NO ESTÁ IMPLEMENTADO EN EL BACK, CON DESCOMENTARLO DEBERÍA ANDAR CUANDO ESTÉ IMPLEMENTADO
      cantHuespedes: cantHuespedes,
    });

    navigate('/accommodationSearch');
  };

  return (
      <form action="" className = 'filtered-search-container' onSubmit={handleSubmit}>

          <div className="filtered-search-element">
            <FaMapMarkerAlt  className="fa-icons"/>
            <Input placeholder="Argentina, Buenos Aires " 
            value = {destino}
            onChange = {(e) => setDestino(e.target.value)}
            />
          </div>
          
          <div className="filtered-search-element">
            <FaCalendarDay className="fa-icons"/>
            <DatePicker.RangePicker placeholder = {[ "Desde" , "Hasta"]} suffixIcon={null}
            value={fechas}
            onChange={(values) => setFechas(values)}
            />
          </div>
          
          <div className="filtered-search-element">
            <FaMale className="fa-icons"/>
            <InputNumber min={1} placeholder="Huespedes" 
            value={cantHuespedes}
            onChange={(value) => setHuespedes(value)}
            />
          </div>

          <button className = 'filtered-search-button' type="submit">Buscar</button>
      </form>
  )
}
export default FilteredSearch