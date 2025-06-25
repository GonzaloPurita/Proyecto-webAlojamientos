import "./AccommodationBookingBoton.css"
import { useNavigate } from 'react-router-dom';

function AccommodationBookingBoton({ alojamiento }) {
    const navigate = useNavigate();

    const handleReservar = () => {
        navigate(`/booking/${alojamiento.id}`, { state: { alojamiento } });
    };

    return (
        <div className="booking-card">
            <h4>USD$ {alojamiento.precioPorNoche}</h4>
            {/* Input de fechas, huéspedes, botón "Reservar", etc. */}
            <button className="btn-reservar" onClick={handleReservar}>
                Reservar
            </button>
        </div>
    )
}

export default AccommodationBookingBoton