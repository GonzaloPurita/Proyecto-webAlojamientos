import AccomodationImage from '../accomodationImage/AccommodationImage.jsx'
import AccommodationCharasteristics from '../accommodationCharacteristics/AccommodationCharasteristics.jsx';
import { FaMapMarkerAlt, FaHome } from "react-icons/fa"
import "./AccommodationCardHorizontal.css"

function AccommodationCardHorizontal({ alojamiento }) {
    const {
        nombre,
        descripcion,
        precioPorNoche,
        moneda,
        direccion,
        fotos,
        caracteristicas,
    } = alojamiento;

    return (
        <section className="accommodation-cardHorizontal">
            <AccomodationImage foto={fotos[0]} />
            <div className="accommodation-cardHorizontal-info">
                <div className="accommodation-cardHorizontal-name-container">
                    <h4 className="accommodation-cardHorizontal-name">{nombre}</h4>
                </div>
                <div className="accommodation-cardHorizontal-location">
                    <h5> <span> <FaMapMarkerAlt /> </span> {direccion.calle} {direccion.altura}, {direccion.ciudad.nombre}</h5>
                </div>
                <h4 className="accommodation-cardHorizontal-price">${precioPorNoche}</h4>
            </div>
        </section>
    )
}
export default AccommodationCardHorizontal