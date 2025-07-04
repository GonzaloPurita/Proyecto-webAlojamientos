import "./AccommodationBookingBoton.css"
import { useNavigate } from 'react-router-dom';
import { jwtDecode } from "jwt-decode";
import { useState, useEffect } from 'react';

function AccommodationBookingBoton({ alojamiento }) {
    const navigate = useNavigate();
    const [isAuthenticated, setIsAuthenticated] = useState(false);

    useEffect(() => {
        // Verificar si el usuario está autenticado
        const token = localStorage.getItem("token");
        if (token) {
            try {
                const decoded = jwtDecode(token);
                // Verificar si el token tiene email y no está expirado
                if (decoded.email && decoded.exp * 1000 > Date.now()) {
                    setIsAuthenticated(true);
                } else {
                    setIsAuthenticated(false);
                }
            } catch (error) {
                console.error("Error al decodificar el token:", error);
                setIsAuthenticated(false);
            }
        } else {
            setIsAuthenticated(false);
        }
    }, []);

    const handleReservar = () => {
        // El login se lo piden en booking, no hace falta
        
        // if (!isAuthenticated) {
        //     alert("Debes iniciar sesión para hacer una reserva");
        //     navigate("/auth/login");
        //     return; // Para no ir a booking
        // }
        navigate(`/booking/${alojamiento.id}`, { state: { alojamiento } });
    };

    return (
        <div className="booking-card">
            <h4>USD$ {alojamiento.precioPorNoche}</h4>
            <span><h5 style={{ color: 'red' }}>Aca va la fecha de Reserva y la cant de huespedes</h5></span>
            <h5>Total:</h5>
            <button 
                className="btn-reservar" 
                onClick={handleReservar}
                style={{ 
                    opacity: isAuthenticated ? 1 : 0.7,
                    cursor: isAuthenticated ? 'pointer' : 'not-allowed'
                }}
            >
                Reservar
            </button>
        </div>
    )
}

export default AccommodationBookingBoton