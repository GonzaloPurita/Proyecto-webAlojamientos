import { FaSwimmingPool, FaPaw, FaCar, FaWifi } from "react-icons/fa"
import "./AccommodationCharasteristics.css"

function AccommodationCharasteristics({ caracteristicas }) {


    return (
        <div className="accommodation-card-characteristics">
            {caracteristicas?.map((caracteristica, index) => (
            <div key={index} className="characteristic">
                {caracteristicaToDiv(caracteristica)}
            </div>
            ))}
        </div>
    )
}

function caracteristicaToDiv(caracteristica) {
  if (caracteristica == 'wifi')
    return <h6> <span><FaWifi/> </span> Wifi</h6>;
  if (caracteristica == 'estacionamiento')
    return <h6> <span><FaCar/> </span> Estacionamiento</h6>;
  if (caracteristica == 'mascotas permitidas')
    return <h6> <span><FaPaw/></span> Mascotas Permitidas</h6>;
  if (caracteristica == 'piscina')
    return <h6> <span> <FaSwimmingPool/> </span> Piscina</h6>;
}

export default AccommodationCharasteristics