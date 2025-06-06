import alojamientos from "../../mocks/alojamientos";
import usuario from "../../mocks/usuarios.js";
import AccommodationCard from "../accommodationCard/AccommodationCard";
import { FaUser } from "react-icons/fa";
import "./BookingScreen.css"
import UserData from "./userData/UserData.jsx";

function BookingScreen() {
  const alojamiento = alojamientos[0]
  const usuario1 = usuario
  return (
    <div>
      <ul>
        <li>Tu selección</li>
        <li>Tus datos</li>
        <li>Terminar reserva</li>
      </ul>
      <hr className="division-line" />
      <div>
        <div>
          <AccommodationCard alojamiento={alojamiento} />
          <div>
            <FaUser />
            <div>
              <p><strong>Has iniciado sesión</strong></p>
              <p>{usuario1.email}</p>
            </div>
            <UserData/>
            <div>
              <h3>Tu hora de llegada</h3>
              <p>Tu habitación estará lista para el check-in a las <strong>16:00</strong></p>
            </div>
            <button>Reservar</button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default BookingScreen