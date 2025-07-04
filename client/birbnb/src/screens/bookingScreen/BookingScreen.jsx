import AccommodationCard from "../../components/accommodationCard/AccommodationCard.jsx";
import { FaUser } from "react-icons/fa";
import "./BookingScreen.css";
import UserData from "../../components/userData/UserData.jsx";
import { postUsers } from "../../services/userServices.js";
import PasosReserva from "../../components/pasosReserva/PasosReserva.jsx";
import { useParams } from "react-router-dom";
import { useEffect, useState, createContext } from "react";
import { getAccommodationById } from "../../services/accommodationServices.js";
import { jwtDecode } from "jwt-decode";
import ReservaData from "../../components/reservaData/ReservaData.jsx";
import { Spinner } from "react-bootstrap";
import { postReserva } from "../../services/bookingServices.js";
import { Link, useLocation } from "react-router-dom";
import { getByEmail } from "../../services/userServices.js";
import { useMisReservasContext } from "../../store/MisReservasContext.jsx";
import { DatePicker } from 'antd'
import { InputNumber } from 'antd'
import { FaCalendarDay, FaMale } from "react-icons/fa"
import '../../components/homeSearch/filteredSearch/FilteredSearch.css'

const BookingScreenContext = createContext();
function BookingScreen() {
  const location = useLocation();
  const { id } = useParams();
  const [alojamiento, setAlojamiento] = useState(null); // REEMPLAZAR EL MOCK POR ESTO
  const [usuario, setUsuario] = useState(null); // para probar logeado {nombre: "Valentin", email:"elpepe@gmail.com"}
  const { cargarReserva } = useMisReservasContext();
  const [fechas, setFechas] = useState([]);

  const [formData, setFormData] = useState(
    usuario
      ? {
          nombre: usuario.nombre,
          email: usuario.email,
          password: usuario.password,
          tipo: "huesped",
        }
      : {
          nombre: "",
          email: "",
          password: "",
          tipo: "huesped",
        }
  );

  // Esto era para cuando estaba el formulario de usuarios
  // const [datosUsuarioConfirmados, setDatosUsuarioConfirmados] = useState(false)
  // const handleFormSubmit = (formCompleto) => {
  //   setFormData(formCompleto)
  //   postUsers(usuario)
  //   setUsuario(usuario)
  //   setDatosUsuarioConfirmados(true)
  // }

  const handleReservaSubmit = (huespedes) => {
    getByEmail(usuario.email).then((huesped) => {
      const reserva = {
        huespedId: huesped.id,
        alojamientoId: alojamiento.id,
        rangoFechas: {
          fechaInicio: fechas[0].toDate(),
          fechaFin: fechas[1].toDate(),
        },
        cantHuespedes: huespedes,
      };
      cargarReserva(reserva); // Crea en el context
      postReserva(reserva); // Crea en la BD
    });
  };

  const handleInputFechas = (fechas) => {
    setFechas(fechas)
    console.log(fechas)
  };

  useEffect(() => {
    async function fetchAlojamiento() {
      console.log("Buscando alojamiento..." + id);
      const data = await getAccommodationById(id);
      console.log(data);
      setAlojamiento(data);
    }
    console.log(alojamiento); // Acá se muestra el alojamiento correctamente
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
          tipo: decoded.tipo,
        });
      } catch (error) {
        console.error("Error al decodificar el token:", error);
      }
    }
  }, []);

  if (!alojamiento) {
    return (
      <div
        className="d-flex justify-content-center align-items-center"
        style={{ height: "60vh" }}
      >
        <Spinner animation="border" role="status" variant="primary">
          <span className="visually-hidden">Cargando...</span>
        </Spinner>
      </div>
    );
  }
  return (
    <BookingScreenContext.Provider
      value={{ usuario, alojamiento, handleReservaSubmit }}
    >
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
                <FaUser color="skyblue" />
                <div>
                  <p>
                    <strong>
                      ¡Hola otra vez {usuario.nombre}! Has iniciado sesión
                    </strong>
                  </p>
                  <p>{usuario.email}</p>
                </div>
              </div>
            )}

            {!usuario && (
              <div className="booking-userData-container">
                <FaUser color="skyblue" />
                <div>
                  <p>
                    ¡
                    <Link
                      to="/auth/login"
                      data-discover="true"
                      state={{ from: location }}
                    >
                      Inicia sesión
                    </Link>{" "}
                    para reservar con los datos que tienes guardados!
                  </p>
                </div>
              </div>
            )}

            <div className="filtered-search-element">
              <FaCalendarDay className="fa-icons" />
              <DatePicker.RangePicker
                placeholder={["Desde", "Hasta"]}
                suffixIcon={null}
                value={fechas}
                onChange={(values) => handleInputFechas(values)}
              />
            </div>

            {/* HORARIO CHECK-IN */}
            <div className="usuario-llegada-container">
              <div>
                <h3>Tu hora de llegada</h3>
                <p>
                  Tu habitación estará lista para el check-in a las{" "}
                  <strong>{alojamiento.horarioCheckIn}</strong>
                </p>
              </div>
            </div>

            {usuario && <ReservaData />}
          </div>
        </div>
      </div>
    </BookingScreenContext.Provider>
  );
}

export default BookingScreen;
export { BookingScreenContext };
