import AccomodationImage from '../accomodationImage/AccommodationImage.jsx'
import { FaMapMarkerAlt, FaHome } from "react-icons/fa"
import "./ReservationCardHorizontal.css"
import { useNavigate } from 'react-router-dom'

function ReservationCardHorizontal({ alojamiento }) {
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
        navigate(`/reservation/${id}`, { state: { alojamiento } }); // TODO: todavia no funciona redirigir al ID correcto porque los alojamientos de la BD no tienen ID
    };

    return (
        <section className="reservation-cardHorizontal">
            <div className="reservation-image-containerHorizontal">
                <AccomodationImage foto={fotos[0]} />
            </div>
            <div className="reservation-cardHorizontal-info">
                <div className="reservation-cardHorizontal-name-container">
                    <h4 className="reservation-cardHorizontal-name">{nombre}</h4>
                    <h5 className="reservation-cardHorizontal-cantHuespedes-text">
                        <span> <FaHome /> </span> {cantHuespedes} Huespedes
                    </h5>
                    <h5> <span> <FaMapMarkerAlt /> </span> {direccion.calle} {direccion.altura}, {direccion.ciudad.nombre}</h5>
                </div>
                <div className="reservation-cardHorizontal-details">
                    <div className="reservation-cardHorizontal-location">
                    </div>
                    <div className="reservation-cardHorizontal-availability">
                        <h4 className="reservation-cardHorizontal-price">${precioPorNoche}</h4>
                        <button className="reservation-cardHorizontal-button" onClick={handleDisponibilidad}>Ver más</button>
                    </div>
                </div>
                
            </div>
        </section>
    )
}
export default ReservationCardHorizontal