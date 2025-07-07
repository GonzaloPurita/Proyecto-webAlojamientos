import "./AccommodationBookingBoton.css";
import { useNavigate } from "react-router-dom";
import { jwtDecode } from "jwt-decode";
import { useState, useEffect } from "react";
import { FaCalendarDay } from "react-icons/fa";
import { DatePicker } from "antd";
import { useFiltrosContext } from "../../../store/FiltrosContext.jsx";
import dayjs from "dayjs";
import { useAuthContext } from "../../../context/authContext/AuthContext.jsx";
import Swal from "sweetalert2";
import { useLocation } from "react-router-dom";
import { obtenerFechasOcupadas } from "../../../services/accommodationServices.js"

function AccommodationBookingBoton({ alojamiento }) {
  const navigate = useNavigate();
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const { filtros, filtradoPor } = useFiltrosContext();
  const [fechas, setFechas] = useState(
    filtros.fechas ? filtros.fechas.map((f) => dayjs(f)) : []
  );
  const { user, changeUserType } = useAuthContext();
  const location = useLocation();

  const fechasOcupadas = obtenerFechasOcupadas(alojamiento)
  const disabledDate = (current) => {
    return fechasOcupadas.some(fecha => current.isSame(fecha, 'day'))
  }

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

  const handleReservar = async () => {

    const confirmResult = await Swal.fire({
      icon: 'question',
      title: '¿Confirmar reserva?',
      text: '¿Estás seguro de que quieres proceder con esta reserva?',
      confirmButtonColor: '#003580',
      showCancelButton: true,
      confirmButtonText: 'Sí, confirmar',
      cancelButtonText: 'Cancelar'
    });

    if (!confirmResult.isConfirmed) {
      navigate('/');
      return;
    }
    
    if(!user) {
        Swal.fire({
        icon: 'error',
        title: `¡Debes iniciar sesión para realizar una reserva!`,
        text: 'Por favor, inicia sesión o regístrate',
        confirmButtonColor: '#003580',
        showCancelButton: true,
        confirmButtonText: 'Iniciar Sesión',
        cancelButtonText: 'Cerrar',
        }).then(async (result) => {
        if (result.isConfirmed) {
            navigate(`/auth/login`, { state: { from: location } });
        }
        });
        return;
    }
    if ( user.tipo !== "huesped") {
      Swal.fire({
        icon: "error",
        title: `¡Solo los huespedes pueden hacer reservas!`,
        text: "Por favor, cambie a su perfil a modo huesped para realizar reservas",
        confirmButtonColor: "#003580",
        showCancelButton: true,
        confirmButtonText: "Cambiar a huésped",
        cancelButtonText: "Cerrar",
      }).then(async (result) => {
        if (result.isConfirmed) {
          await changeUserType("huesped");
        }
      });
    } else navigate(`/booking/${alojamiento.id}`, { state: { alojamiento } });
  };

  const handlePrice = (moneda) => {
    switch (moneda) {
      case "dolar":
        return "US$";
      case "peso argentino":
        return "ARS$";
      case "reales":
        return "R$";
      default:
        return "$";
    }
  };
  const cantidadDeDias =
    fechas.length === 2 ? fechas[1].diff(fechas[0], "day") : 0;

  const handleDateChange = (values) => {
    setFechas(values);
    filtradoPor({
      ...filtros,
      fechas: values.map((f) => f.toISOString()),
    });
  };

  return (
    <div className="booking-card">
      <div className="booking-date-picker">
        <FaCalendarDay className="fa-icons" />
        <DatePicker.RangePicker
          placeholder={["Desde", "Hasta"]}
          suffixIcon={null}
          disabledDate={disabledDate}
          value={fechas}
          onChange={handleDateChange}
          renderExtraFooter={() => (
            <div style={{ textAlign: 'center', fontSize: 15, color: '#888' }}>
              Las fechas marcadas en gris no están disponibles
            </div>
          )}
        />
      </div>
      <h4>
        {" "}
        Precio por noche: {handlePrice(alojamiento.moneda)}{" "}
        {alojamiento.precioPorNoche}
      </h4>
      <h4> Cantidad de días: {cantidadDeDias} </h4>
      <h4>
        {" "}
        Total: {handlePrice(alojamiento.moneda)}{" "}
        {alojamiento.precioPorNoche * cantidadDeDias}
      </h4>
      <button
        className="btn-reservar"
        onClick={handleReservar}
        style={{
          opacity: isAuthenticated ? 1 : 0.7,
        }}
      >
        Reservar
      </button>
    </div>
  );
}

export default AccommodationBookingBoton;
