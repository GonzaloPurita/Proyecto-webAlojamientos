import { DatePicker } from 'antd';
import { InputNumber } from 'antd';
import { Input } from 'antd';
import './FilteredSearch.css'
import { FaMapMarkerAlt  , FaCalendarDay, FaMale } from "react-icons/fa";

function FilteredSearch() {
  return (
      <form action="" className = 'filtered-search-container'>

          <div className="filtered-search-element">
            <FaMapMarkerAlt  className="fa-icons"/>
            <Input placeholder="¿A dónde vas? " />
          </div>
          
          <div className="filtered-search-element">
            <FaCalendarDay className="fa-icons"/>
            <DatePicker.RangePicker placeholder = {[ "Desde" , "Hasta"]} suffixIcon={null}/>
          </div>
          
          <div className="filtered-search-element">
            <FaMale className="fa-icons"/>
            <InputNumber min={1} placeholder="Huespedes" />
          </div>

          <button className = 'filtered-search-button' type="submit">Buscar</button>
      </form>
  )
}
export default FilteredSearch