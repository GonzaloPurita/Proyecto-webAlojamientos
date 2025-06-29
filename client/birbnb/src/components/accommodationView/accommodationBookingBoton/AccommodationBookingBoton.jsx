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
            <span><h5 style={{ color: 'red' }}>Aca va la fecha de Reserva y la cant de huespedes</h5></span>
            <h5>Total:</h5>
            <button className="btn-reservar" onClick={handleReservar}>
                Reservar
            </button>
        </div>
    )
}

export default AccommodationBookingBoton