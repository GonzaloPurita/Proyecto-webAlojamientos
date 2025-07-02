import AccommodationCard from "../../components/accommodationCard/AccommodationCard.jsx";
import { FaUser } from "react-icons/fa";
import "./BookingScreen.css"
import UserData from "../../components/userData/UserData.jsx";
import PasosReserva from "../../components/pasosReserva/PasosReserva.jsx";
import { useParams } from "react-router-dom";
import { useEffect, useState, createContext } from "react";
import { getAccommodationById } from '../../services/accommodationServices.js';
import { jwtDecode } from "jwt-decode";
import ReservaData from "../../components/reservaData/ReservaData.jsx";
import { Spinner } from "react-bootstrap";
import { postReserva } from "../../services/bookingServices.js";
import {Link, useLocation} from "react-router-dom"
import {postUsers} from "../../services/userServices.js"

const BookingScreenContext = createContext();
function BookingScreen() {
  const location = useLocation();
  const {id} = useParams();
  const [alojamiento, setAlojamiento] = useState(null); // REEMPLAZAR EL MOCK POR ESTO
  const [usuario, setUsuario] = useState(null); // para probar logeado {nombre: "Valentin", email:"elpepe@gmail.com"}

  const [formData, setFormData] = useState(
    usuario
      ? {
          nombre: usuario.nombre,
          email: usuario.email,
          password: usuario.password,
          tipo: "huesped"
        }
      : {
          nombre: "",
          email: "",
          password: "",
          tipo: "huesped"
        }
  );  
  
  const [datosUsuarioConfirmados, setDatosUsuarioConfirmados] = useState(false)

  const handleFormSubmit = (formCompleto) => {
    setFormData(formCompleto)
    postUsers(usuario)
    setUsuario(usuario)
    setDatosUsuarioConfirmados(true)
  }

  const handleReservaSubmit = () => {
    postReserva({
    huespedId: "68479b3cb9bb5efe25e3f9e1",
    alojamientoId: "68479918b9bb5efe25e3f4a6",
    rangoFechas: {
      fechaInicio: "2030-06-04T10:00:00.000Z",
      fechaFin: "2030-07-03T10:00:00.000Z"
    },
    cantHuespedes: 3
  })
  }
  console.log("Enviando: "+ datosUsuarioConfirmados)

   useEffect(() => {
    async function fetchAlojamiento() {
        console.log("Buscando alojamiento..." + id)
        const data = await getAccommodationById(id);
        console.log(data)
        setAlojamiento(data);
    }
    console.log(alojamiento) // Acá se muestra el alojamiento correctamente
    fetchAlojamiento();
  }, []);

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

  if (!alojamiento) {
    return (
      <div className="d-flex justify-content-center align-items-center" style={{ height: "60vh" }}>
        <Spinner animation="border" role="status" variant="primary">
          <span className="visually-hidden">Cargando...</span>
        </Spinner>
      </div>
    );
  }
  return (
    <BookingScreenContext.Provider value = {{handleFormSubmit, usuario, alojamiento, handleReservaSubmit, datosUsuarioConfirmados}}>
      <div className="booking-screen-container">
        <PasosReserva />
        
        <hr className="division-line" />

        <div className="booking-main-container">
          {/* ACCOMMODATION CARD */}
          <div className="booking-accommodationCard-container">
            <AccommodationCard alojamiento={alojamiento} />
          </div>
          <div className="booking-info-container">

            {/* ALREADY LOGIN CONTAINER */}
            {usuario && (
              <div className="booking-userData-container">
                <FaUser color="skyblue"/>
                <div>
                  <p><strong>¡Hola otra vez {usuario.nombre}! Has iniciado sesión</strong></p>
                  <p>{usuario.email}</p>
                </div>
              </div>
            )}

            {!usuario && (
              <div className="booking-userData-container">
                <FaUser color="skyblue"/>
                <div>
                  <p>¡<Link to="/auth/login" data-discover="true" state={{from:location}}>Inicia sesión</Link> para reservar con los datos que tienes guardados o introduce tus datos!</p>
                </div>
              </div>
            )}

            {/* REGISTER FORM */}
            {!usuario && (
              <UserData/>
            )}
            

            {/* HORARIO CHECK-IN */}
            <div className="usuario-llegada-container">
              <div>
                <h3>Tu hora de llegada</h3>
                <p>Tu habitación estará lista para el check-in a las <strong>{alojamiento.horarioCheckIn}</strong></p>
              </div>
            </div>
          
            {(datosUsuarioConfirmados || usuario) && (
              <ReservaData/>
            )}
            
          </div>
          
        </div>
      </div>
    </BookingScreenContext.Provider>
  );
}

export default BookingScreen
export { BookingScreenContext };
