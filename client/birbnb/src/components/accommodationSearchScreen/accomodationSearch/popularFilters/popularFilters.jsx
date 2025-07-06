import "./popularFilters.css"
import Filter from "./Filter.jsx"
import { useState, useEffect } from "react";
import { getCharacteristics } from '../../../../services/characteristicsService.js';

const characteristics = async () => await getCharacteristics()

const PopularFilters = ({ filtrar }) => {
  const [filtrosPopulares, setFiltrosPopulares] = useState(null);
  const [characteristics, setCharacteristics] = useState([])

  useEffect(() => {
    const fetch = async () => {
      const data = await getCharacteristics()
      setCharacteristics(data)
    }
    fetch()
    console.log(characteristics)
  }, [])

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

  const capitalize = (str) => str.charAt(0).toUpperCase() + str.slice(1);

  return (
    <div className="filters">
      {characteristics.map((charac, i) => (
        <Filter 
          key={i} 
          titulo={capitalize(charac)} 
          agregarFiltro={agregarFiltro} 
          filtrosPopulares={filtrosPopulares} 
        />))}
    </div>
  )
}


export default PopularFilters
