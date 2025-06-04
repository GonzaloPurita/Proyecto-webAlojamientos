import { FaSwimmingPool, FaPaw, FaCar, FaWifi } from "react-icons/fa"
import "./AccommodationCharasteristics.css"

function AccommodationCharasteristics({ caracteristicas }) {

    return (
        <>
            {caracteristicas.map((caracteristica) => (
                caracteristicaToDiv(caracteristica)
            ))}
        </>
    )
}

function caracteristicaToDiv(caracteristica) {
    if (caracteristica == 'wifi')
        return (
            <div className="characteristic">
                <h6> <span> <FaWifi/> </span> Wifi</h6>
            </div>
        )
    if (caracteristica == "estacionamiento") {
        return (
            <div className="characteristic" >
                <h6> <span> <FaCar/> </span> Estacionamiento</h6>
            </div>
        )
    }
    if (caracteristica == 'mascotas permitidas') {
        return (
            <div className="characteristic">
                <h6> <span> <FaPaw/> </span> Mascotas Permitidas</h6>
            </div>
        )
    }
    if (caracteristica == 'piscina') {
        return (
            <div className="characteristic">
                <h6> <span> <FaSwimmingPool/> </span> Piscina</h6>
            </div>
        )
    }
}

export default AccommodationCharasteristics