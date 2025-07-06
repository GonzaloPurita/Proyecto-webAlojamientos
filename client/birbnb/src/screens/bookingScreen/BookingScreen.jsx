import AccommodationCard from "../../components/accommodationCard/AccommodationCard.jsx";
import { FaUser } from "react-icons/fa";
import "./BookingScreen.css";
import PasosReserva from "../../components/pasosReserva/PasosReserva.jsx";
import { useParams, useNavigate } from "react-router-dom";
import { useEffect, useState, createContext, use } from "react";
import { getAccommodationById } from "../../services/accommodationServices.js";
import { jwtDecode } from "jwt-decode";
import ReservaData from "../../components/reservaData/ReservaData.jsx";
import { Spinner } from "react-bootstrap";
import { postReserva } from "../../services/bookingServices.js";
import { Link, useLocation } from "react-router-dom";
import { getByEmail } from "../../services/userServices.js";
import { useMisReservasContext } from "../../store/MisReservasContext.jsx";
import { useFiltrosContext } from "../../store/FiltrosContext.jsx";
import { DatePicker } from 'antd'
import dayjs from 'dayjs';
import Swal from 'sweetalert2';
import { FaCalendarDay, FaMale } from "react-icons/fa"
import '../../components/homeSearch/filteredSearch/FilteredSearch.css'
import AccommodationCardHorizontal from "../../components/accommodationCard/AccommodationCardHorizontal.jsx";
import { useAuthContext } from "../../context/authContext/AuthContext.jsx";

const BookingScreenContext = createContext();
function BookingScreen() {
  const { filtros, filtradoPor } = useFiltrosContext();
  const {setRecargarReservas} = useMisReservasContext();
  const location = useLocation();
  const { id } = useParams();
  const [alojamiento, setAlojamiento] = useState(null);
  const [usuario, setUsuario] = useState(null);
  const [fechas, setFechas] = useState(filtros.fechas ? filtros.fechas.map(f => dayjs(f)) : []);
  const [datosUsuarioConfirmados, setDatosUsuarioConfirmados] = useState(false);
  const navigate = useNavigate()
  const [cambioResolucion, setcambioResolucion] = useState(false);
  const { user, changeUserType } = useAuthContext();

  useEffect(() => {
    const handleResize = () => {
      const changeResolution = window.innerWidth <= 1100;
      if (changeResolution !== cambioResolucion) {
        setcambioResolucion(changeResolution);
      }
    };

    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, [cambioResolucion]);

  const handleReservaSubmit = (huespedes) => {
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
        console.log("Tipo de usuario: ", user.tipo);
        if (result.isConfirmed) {
          await changeUserType('huesped');
        }
      });
    } 
    else{
      Swal.fire({
        icon: 'success',
        title: `¡Reserva realizada con éxito!`,
        text: 'Encontrará la reserva en Mis Reservas',
        showCancelButton: true,
        confirmButtonColor: '#003580',
        confirmButtonText: 'Ir a Mis Reservas',
        cancelButtonText: 'Cerrar',
      }).then(async (result) => {
        console.log("Tipo de usuario: ", user.tipo);
        if (result.isConfirmed) {
          navigate(`/myReservations`);
        }
        else
          navigate(`/auth/login`, { state: { from: location } });
      });
      getByEmail(user.email).then((huesped) => {
        const reserva = {
          huespedId: huesped.id,
          alojamientoId: alojamiento.id,
          rangoFechas: {
            fechaInicio: fechas[0].toDate(),
            fechaFin: fechas[1].toDate(),
          },
          cantHuespedes: huespedes,
        }; 
        postReserva(reserva); // Crea en la BD
        setRecargarReservas(true)
      });
    }
  };

  const handleInputFechas = (fechas) => {
    setFechas(fechas)
    filtradoPor({ 
        ...filtros,
        fechas: fechas.map(f => f.toISOString())
    })
  };

  useEffect(() => {
    async function fetchAlojamiento() {
      const data = await getAccommodationById(id);
      setAlojamiento(data);
    }
    fetchAlojamiento();
  }, []);

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (token) {
      try {
        const decoded = jwtDecode(token);
        setUsuario({
          email: decoded.email,
          nombre: decoded.nombre,
          tipo: decoded.tipo,
        });
        setDatosUsuarioConfirmados(true)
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
      value={{ usuario, alojamiento, handleReservaSubmit, datosUsuarioConfirmados }}
    > 
      <div className="reservations-image"></div>
      <div className="booking-screen-container">
        {!cambioResolucion && (<PasosReserva />)}

        <div className="booking-main-container">
          {/* ACCOMMODATION CARD */}
          <div className="booking-accommodationCard-container">
            {!cambioResolucion && (<AccommodationCard alojamiento={alojamiento} />)}
            {cambioResolucion && (
              <div className="card-container">
                <AccommodationCardHorizontal alojamiento={alojamiento}/>
              </div>
            
            )}
          </div>
          <div className="booking-info-container">
            {/* ALREADY LOGIN CONTAINER */}
            {user && (
              <div className="booking-userData-container">
                <FaUser color="skyblue" />
                <div>
                  <p>
                    <strong>
                      ¡Hola otra vez {user.nombre}! Has iniciado sesión
                    </strong>
                  </p>
                  <p>{user.email}</p>
                </div>
              </div>
            )}

            {!user && (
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

            <div className="usuario-llegada-container">
              <h3>Confirma la fecha</h3>
              <div className="user-search-element">
                <FaCalendarDay className="fa-icons" />
                <DatePicker.RangePicker
                  placeholder={["Desde", "Hasta"]}
                  suffixIcon={null}
                  value={fechas}
                  onChange={(values) => handleInputFechas(values)}
                />
              </div>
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

            {user && <ReservaData />}
          </div>
        </div>
      </div>
    </BookingScreenContext.Provider>
  );
}

export default BookingScreen;
export { BookingScreenContext };
