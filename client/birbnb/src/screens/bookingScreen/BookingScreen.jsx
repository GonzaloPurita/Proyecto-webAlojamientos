import alojamientos from "../../mocks/alojamientos.js";
import AccommodationCard from "../../components/accommodationCard/AccommodationCard.jsx";
import { FaUser } from "react-icons/fa";
import "./BookingScreen.css"
import UserData from "../../components/userData/UserData.jsx";
import PasosReserva from "../../components/pasosReserva/PasosReserva.jsx";
import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import { getAllAccommodations } from '../../services/accommodationServices.js';
import { jwtDecode } from "jwt-decode";
import { Spinner } from "react-bootstrap";

function BookingScreen() {
  const { id } = useParams();
  const [alojamiento, setAlojamiento] = useState(null); // REEMPLAZAR EL MOCK POR ESTO
  const [usuario, setUsuario] = useState(null);
  const alojamientoMock = alojamientos[0];

  useEffect(() => {
      async function fetchAlojamiento() {
          const data = await getAllAccommodations({ id: id });
          setAlojamiento(data);
      }
      fetchAlojamiento();
  }, [id]);

  useEffect(() => {
    // Obtener información del usuario desde el token JWT
    const token = localStorage.getItem("token");
    if (token) {
      try {
        const decoded = jwtDecode(token);
        setUsuario({
          email: decoded.email,
          nombre: decoded.nombre,
          tipo: decoded.tipo
        });
      } catch (error) {
        console.error("Error al decodificar el token:", error);
      }
    }
  }, []);
  return (
    <div className="booking-screen-container">
      <PasosReserva />
      <hr className="division-line" />
      <div className="booking-main-container">
        <div className="booking-accommodationCard-container">
          <AccommodationCard alojamiento={alojamientoMock} />
        </div>
        <div className="booking-info-container">
          <div className="booking-userData-container">
            <FaUser color="skyblue"/>
            <div>
              <p><strong>Has iniciado sesión</strong></p>
              <p>{usuario ? usuario.nombre : <Spinner animation="border" size="sm" />}</p>
            </div>
          </div>
            <UserData/>
          <div className="usuario-llegada-container">
            <div>
              <h3>Tu hora de llegada</h3>
              <p>Tu habitación estará lista para el check-in a las <strong>16:00</strong></p>
            </div>
          </div>
        </div>
        
      </div>
    </div>
  );
}

export default BookingScreen

