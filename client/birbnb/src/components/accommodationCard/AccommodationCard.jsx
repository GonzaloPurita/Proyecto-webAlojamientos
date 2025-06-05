import AccomodationImage from '../accomodationImage/AccommodationImage.jsx'
import AccommodationCharasteristics from '../accommodationCharacteristics/AccommodationCharasteristics.jsx';
import { FaMapMarkerAlt, FaHome } from "react-icons/fa"
import "./AccommodationCard.css"

function AccommodationCard({ alojamiento }) {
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
        <section className="accommodation-card">
            <div className="accommodation-image-container">
                <AccomodationImage foto={fotos[0]} />
            </div>
            <div className="accommodation-card-name-container">
                <h4 className="accommodation-card-name">{nombre}</h4>
            </div>
            <div className="accommodation-card-location">
                <h5> <span> <FaMapMarkerAlt /> </span> {direccion.calle} {direccion.altura}, {direccion.ciudad.nombre}</h5>
            </div>
            <AccommodationCharasteristics caracteristicas={caracteristicas} />
            <h4 className="accommodation-card-price">${precioPorNoche}</h4>
        </section>
    )
}
export default AccommodationCard