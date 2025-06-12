import "./popularFilters.css"
import Filter from "./Filter.jsx"
import { useState } from "react";

const PopularFilters = ({ filtrar }) => {
  const [filtrosPopulares, setFiltrosPopulares] = useState(null);

  // filtros = ["wifi", "estacionamiento", "mascotas permitidas"]

  const agregarFiltro = (titulo, valor) => {
    let filtros = []
    
    // Si mis filtros son nulos inicializo la lista vacía
    if(filtrosPopulares === null) filtros = []
    else filtros = filtrosPopulares
    
    if (valor) { // Si está checked
      filtros.push(titulo)
      setFiltrosPopulares(filtros)
    }
    else if(filtrosPopulares !=null) { // Si no está checked
      if(filtrosPopulares.includes(titulo)){
        filtros = filtros.filter(c => c !== titulo)
        setFiltrosPopulares(filtros)
      }
    }

    // Si la lista quedó vacía la seteo como null para el buen manejo en componentes padres
    if(filtros != null) {
      if(filtros.length === 0) {
        setFiltrosPopulares(null)
      }
    }

    filtrar({caracteristicas: filtros})
  }  

  return (
      <div className="filters">
        <Filter titulo="Wifi" agregarFiltro={agregarFiltro} filtrosPopulares={filtrosPopulares}></Filter>
        <Filter titulo="Piscina" agregarFiltro={agregarFiltro} filtrosPopulares={filtrosPopulares}></Filter>
        <Filter titulo="Mascotas Permitidas" agregarFiltro={agregarFiltro} filtrosPopulares={filtrosPopulares}></Filter>
        <Filter titulo="Estacionamiento" agregarFiltro={agregarFiltro} filtrosPopulares={filtrosPopulares}></Filter>
    </div>
  )
}
export default PopularFilters
