import alojamientos from "../../mocks/alojamientos";
import usuario from "../../mocks/usuarios.js";
import AccommodationCard from "../accommodationCard/AccommodationCard";
import { FaUser } from "react-icons/fa";
import "./BookingScreen.css"
import UserData from "./userData/UserData.jsx";
import PasosReserva from "./pasosReserva/PasosReserva.jsx";

function BookingScreen() {
  const alojamiento = alojamientos[0]
  const usuario1 = usuario
  return (
    <div>
      <PasosReserva />
      <hr className="division-line" />
      <div className="booking-main-container">
        <div className="booking-accommodationCard-container">
          <AccommodationCard alojamiento={alojamiento} />
        </div>
        <div className="booking-info-container">
          <div className="booking-userData-container">
            <FaUser color="skyblue"/>
            <div>
              <p><strong>Has iniciado sesión</strong></p>
              <p>{usuario1.email}</p>
            </div>
          </div>
            <UserData/>
          <div className="usuario-llegada-container">
            <div>
              <h3>Tu hora de llegada</h3>
              <p>Tu habitación estará lista para el check-in a las <strong>16:00</strong></p>
            </div>
          </div>
          <button className="boton-reserva">Reservar</button>
        </div>
        
      </div>
    </div>
  );
}

export default BookingScreen