import AccomodationImage from '../accomodationImage/AccommodationImage.jsx'
import { FaMapMarkerAlt, FaHome } from "react-icons/fa"
import "./AccommodationCardHorizontal.css"
import { useNavigate } from 'react-router-dom'

function AccommodationCardHorizontal({ alojamiento }) {
    const {
        id,
        nombre,
        descripcion,
        precioPorNoche,
        moneda,
        direccion,
        fotos,
        caracteristicas,
        cantHuespedes,
    } = alojamiento;

    const navigate = useNavigate();

    const handleDisponibilidad = () => {
        navigate(`/accommodation/${id}`, { state: { alojamiento } }); // TODO: todavia no funciona redirigir al ID correcto porque los alojamientos de la BD no tienen ID
    };

    const handlePrice = (moneda) => {
        switch(moneda) {
            case 'dolar':
                return 'US$'
            case 'peso argentino':
                return 'ARS$'
            case 'reales':
                return 'R$'
            default:
                return '$'
        }
    }

    return (
        <section className="accommodation-cardHorizontal">
            <div className="accomodation-image-containerHorizontal">
                <AccomodationImage foto={fotos[0]} />
            </div>
            <div className="accommodation-cardHorizontal-info">
                <div className="accommodation-cardHorizontal-name-container">
                    <h4 className="accommodation-cardHorizontal-name">{nombre}</h4>
                    <h5 className="accommodation-cardHorizontal-cantHuespedes-text">
                        <span> <FaHome /> </span> {cantHuespedes} Huespedes
                    </h5>
                </div>
                <div className="accommodation-cardHorizontal-details">
                    <div className="accommodation-cardHorizontal-location">
                        <h5> <span> <FaMapMarkerAlt /> </span> {direccion.calle} {direccion.altura}, {direccion.ciudad.nombre}</h5>
                    </div>
                    <div className="accommodation-cardHorizontal-availability">
                        <h4 className="accommodation-cardHorizontal-price">{handlePrice(moneda)}{precioPorNoche}</h4>
                        <button className="accommodation-cardHorizontal-button" onClick={handleDisponibilidad}>Ver más</button>
                    </div>
                </div>
                
            </div>
        </section>
    )
}
export default AccommodationCardHorizontal