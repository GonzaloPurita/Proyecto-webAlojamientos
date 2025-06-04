import "./popularFilters.css"
import Filter from "./Filter.jsx"

const popularFilters = () => {
  return (
    <div className="filters">
        <Filter titulo="Wifi"></Filter>
        <Filter titulo="Piscina"></Filter>
        <Filter titulo="Mascotas Permitidas"></Filter>
        <Filter titulo="Estacionamiento"></Filter>
    </div>
  )
}
export default popularFilters
