import AccomodationImage from '../accomodationImage/AccommodationImage.jsx'
import AccommodationCharasteristics from '../accommodationCharacteristics/AccommodationCharasteristics.jsx';
import { FaMapMarkerAlt, FaHome } from "react-icons/fa"
import { useNavigate } from 'react-router-dom';
import "./AccommodationCard.css"

function AccommodationCard({ alojamiento }) {
    const navigate = useNavigate();
    const {
        id,
        nombre,
        descripcion,
        precioPorNoche,
        moneda,
        direccion,
        fotos,
        caracteristicas
    } = alojamiento;

    const handleAccommodationClick = () => { // uso navigate porque no se si se va a necesitar usar algo del alojamiento en la otra pantalla (se le puede pasar el estado del alojamiento)
        navigate(`/accommodation/${id}`);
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
        <section className="accommodation-card">
            <div className="accommodation-image-container" onClick={handleAccommodationClick} style={{ cursor: 'pointer' }}>
                <AccomodationImage foto={fotos[0]} />
            </div>
            <div className="accommodation-card-name-container" onClick={handleAccommodationClick} style={{ cursor: 'pointer' }}>
                <h4 className="accommodation-card-name">{nombre}</h4>
            </div>
            <div className="accommodation-card-location">
                <h5> <span> <FaMapMarkerAlt /> </span> {direccion.calle} {direccion.altura}, {direccion.ciudad.nombre}</h5>
            </div>
            <div className="accommodation-card-characteristics-container">
            <AccommodationCharasteristics caracteristicas={caracteristicas} />
            </div>
            <h4 className="accommodation-card-price">{handlePrice(moneda)}{precioPorNoche}</h4>
        </section>
    )
}
export default AccommodationCard