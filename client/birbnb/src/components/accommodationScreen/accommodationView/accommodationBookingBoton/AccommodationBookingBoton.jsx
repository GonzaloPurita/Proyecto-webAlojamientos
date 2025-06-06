import "./AccommodationBookingBoton.css"

function AccommodationBookingBoton({ alojamiento }) {
    return (
        <div className="booking-card">
            <h4>USD$ {alojamiento.precioPorNoche}</h4>
            {/* Input de fechas, huéspedes, botón "Reservar", etc. */}
            <button className="btn-reservar">Reservar</button>
        </div>
    )
}

export default AccommodationBookingBoton