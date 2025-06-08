import "./Filter.css"
import { FaSwimmingPool, FaPaw, FaCar, FaWifi } from "react-icons/fa"
import { useState } from "react";

function Filter({titulo, agregarFiltro}) {
  const [checked, setChecked] = useState(false);

  const handleChange = (event) => {
    setChecked(event.target.checked)
    agregarFiltro(titulo.toLowerCase(), event.target.checked)
  };

  return (
     <div className="filter-characteristic">
      <label className="custom-checkbox">
        <input
          type="checkbox"
          checked={checked}
          onChange = {handleChange}
          //onChange = {(e) => setChecked(e.target.checked)}
        />
        <span className="checkbox-display">
          {iconConverter(titulo)}
        </span>
        <span className="label-text">{titulo}</span>
      </label>
      <h5>0</h5>
    </div>
  )
}

function iconConverter(word) {
  let size = 15
  if(word==="Wifi") return (<FaWifi color="white" size={size} />)
  if(word==="Piscina") return (<FaSwimmingPool color="white" size={size} />)
  if(word==="Mascotas Permitidas") return (<FaPaw color="white" size={size} />)
  if(word==="Estacionamiento") return (<FaCar color="white" size={size} />)
}

export default Filter
