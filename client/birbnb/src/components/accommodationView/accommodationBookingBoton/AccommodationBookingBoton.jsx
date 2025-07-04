import "./AccommodationBookingBoton.css"
import { useNavigate } from 'react-router-dom';
import { jwtDecode } from "jwt-decode";
import { useState, useEffect } from 'react';
import { FaCalendarDay } from "react-icons/fa"
import { DatePicker } from 'antd'
import { useFiltrosContext } from "../../../store/FiltrosContext.jsx";
import dayjs from 'dayjs';

function AccommodationBookingBoton({ alojamiento }) {
    const navigate = useNavigate();
    const [isAuthenticated, setIsAuthenticated] = useState(false);
    const { filtros, filtradoPor } = useFiltrosContext();
    const [fechas, setFechas] = useState(filtros.fechas ? filtros.fechas.map(f => dayjs(f)) : [])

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
    const cantidadDeDias = fechas.length === 2 ? fechas[1].diff(fechas[0], 'day') : 0;

    const handleDateChange = (values) => {
        setFechas(values)
        filtradoPor({ 
            ...filtros,
            fechas: values.map(f => f.toISOString())
        })
    }

    return (
        <div className="booking-card">
            <div className="booking-date-picker">
                <FaCalendarDay className="fa-icons" />
                <DatePicker.RangePicker
                    placeholder={["Desde", "Hasta"]}
                    suffixIcon={null}
                    value={fechas}
                    onChange={handleDateChange}
                />
            </div>
            <h4> Precio por noche: {handlePrice(alojamiento.moneda)} {alojamiento.precioPorNoche}</h4>
            <h4> Cantidad de días: {cantidadDeDias} </h4>
            <h4> Total: {handlePrice(alojamiento.moneda)} {alojamiento.precioPorNoche * cantidadDeDias}</h4>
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