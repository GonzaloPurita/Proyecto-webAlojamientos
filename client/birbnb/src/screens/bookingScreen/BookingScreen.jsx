import AccommodationCard from "../../components/accommodationCard/AccommodationCard.jsx";
import { FaUser } from "react-icons/fa";
import "./BookingScreen.css";
import PasosReserva from "../../components/pasosReserva/PasosReserva.jsx";
import { useParams, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import { getAccommodationById } from "../../services/accommodationServices.js";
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
import { FaCalendarDay } from "react-icons/fa"
import '../../components/homeSearch/filteredSearch/FilteredSearch.css'
import AccommodationCardHorizontal from "../../components/accommodationCard/AccommodationCardHorizontal.jsx";
import { useAuthContext } from "../../context/authContext/AuthContext.jsx";
import { obtenerFechasOcupadas } from "../../services/accommodationServices.js"

function BookingScreen() {
  const { filtros, filtradoPor } = useFiltrosContext();
  const {setRecargarReservas} = useMisReservasContext();
  const location = useLocation();
  const { id } = useParams();
  const [alojamiento, setAlojamiento] = useState(null);
  const [fechas, setFechas] = useState(filtros.fechas ? filtros.fechas.map(f => dayjs(f)) : []);
  const navigate = useNavigate()
  const [cambioResolucion, setcambioResolucion] = useState(false);
  const [cambiandoTipo, setCambiandoTipo] = useState(false);
  const { user, changeUserType } = useAuthContext();
  const [fechaTocada, setFechaTocada] = useState(false)
  const [avisoFechasIncompletas, setAvisoFechasIncompletas] = useState(false);

  const cantDias = (fecha1, fecha2) => {
    const fechaInicio = new Date(fecha1);
    const fechaFin = new Date(fecha2);
    const diferenciaEnMs = Math.abs(fechaInicio - fechaFin);
    const dias = Math.floor(diferenciaEnMs / (1000 * 60 * 60 * 24));
    return dias;
  };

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

  const fechasOcupadas = obtenerFechasOcupadas(alojamiento)
  const disabledDate = (current) => {
    return fechasOcupadas.some(fecha => current.isSame(fecha, 'day'))
  }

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

  const handleReservaSubmit = async (huespedes) => {
    if(!fechas || fechas.length === 0 || !fechas[0] || !fechas[1]) {
      setAvisoFechasIncompletas(true);
      return 'fechas_incompletas';
    }
    else if(!user) {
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
      return 'no_logueado';
    }    else if ( user.tipo !== "huesped") {
      const result = await Swal.fire({
        icon: "error",
        title: `¡Solo los huespedes pueden hacer reservas!`,
        text: "Por favor, cambie a su perfil a modo huesped para realizar reservas",
        confirmButtonColor: "#003580",
        showCancelButton: true,
        confirmButtonText: "Cambiar a huésped",
        cancelButtonText: "Cerrar",
      });
      
      if (result.isConfirmed) {
        setCambiandoTipo(true);
        try {
          await changeUserType('huesped');
          setCambiandoTipo(false);
          await Swal.fire({
            icon: 'success',
            title: '¡Cambio exitoso!',
            text: 'Ahora puedes realizar tu reserva',
            confirmButtonColor: '#003580',
            confirmButtonText: 'Continuar',
          });
        } catch (error) {
          setCambiandoTipo(false);
          await Swal.fire({
            icon: 'error',
            title: 'Error al cambiar tipo de usuario',
            text: 'Inténtalo nuevamente',
            confirmButtonColor: '#003580',
          });
        }
      }
      
      return 'no_es_huesped';
    }
    else{
      Swal.fire({
        icon: 'question',
        title: '¿Confirmar reserva?',
        text: `Usted realizará una reserva en ${alojamiento.nombre} desde el día ${fechas[0].toDate().toLocaleDateString('es-AR', { day: 'numeric', month: 'long', year: 'numeric' })} al día ${fechas[1].toDate().toLocaleDateString('es-AR', { day: 'numeric', month: 'long', year: 'numeric' })} con un precio de ${handlePrice(alojamiento.moneda)}${alojamiento.precioPorNoche} por noche para ${huespedes} persona/s`,
        confirmButtonColor: '#003580',
        showCancelButton: true,
        confirmButtonText: 'Sí, confirmar',
        cancelButtonText: 'Cancelar'
       }).then(async (result) => {
        if (result.isConfirmed) {
          navigate(`/myReservations`);
          setFechaTocada(true)
          Swal.fire({
            icon: 'success',
            title: `¡Reserva realizada con éxito!`,
            text: 'Encontrará la reserva en Mis Reservas',
            showCancelButton: true,
            confirmButtonColor: '#003580',
            confirmButtonText: 'Ir a Mis Reservas',
            cancelButtonText: 'Cerrar',
          }).then(async (result) => {
            if (result.isConfirmed) {
              navigate(`/myReservations`);
            }
            else
              navigate(`/`);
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
            console.log("Creando reserva", reserva)
            postReserva(reserva); // Crea en la BD
            setRecargarReservas(true)
          });
        }
      });

      return 'reserva_exitosa';
    }
  };

  const handleInputFechas = (fechas) => {
    setFechas(fechas)
    filtradoPor({ 
        ...filtros,
        fechas: fechas.map(f => f.toISOString())
    })
    if(fechas[0] && fechas[1]) setAvisoFechasIncompletas(false)
  };

  useEffect(() => {
    async function fetchAlojamiento() {
      const data = await getAccommodationById(id);
      setAlojamiento(data);
    }
    fetchAlojamiento();
  }, [id]);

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
    <div>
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
                  disabledDate={disabledDate}
                  renderExtraFooter={() => (
                    <div style={{ textAlign: 'center', fontSize: 15, color: '#888' }}>
                       Las fechas marcadas en gris no están disponibles
                    </div>
                  )}
                />
                
              </div>
              {avisoFechasIncompletas && (<span style={{ color: "red" }}>Por favor ingrese una fecha</span>)}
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

            {user && (
              <ReservaData 
                handleReservaSubmit={handleReservaSubmit}
                alojamiento={alojamiento}
                cambiandoTipo={cambiandoTipo}
              />
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default BookingScreen;
