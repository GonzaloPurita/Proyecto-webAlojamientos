import AccomodationImage from "../accomodationImage/AccommodationImage.jsx";
import { FaMapMarkerAlt, FaHome, FaClock } from "react-icons/fa";
import "./ReservationCardHorizontal.css";
import { useEffect, useState } from "react";
import { getAccommodationById } from "../../services/accommodationServices.js";
import {
  confirmarReserva,
  cancelarReserva,
  rechazarReserva,
} from "../../services/bookingServices.js";
import { useMisReservasContext } from "../../store/MisReservasContext.jsx";
import EditarReservaModal from "./EditarReservaModal.jsx";
import { Modal, Input, Tag, Spin } from "antd";
import Swal from "sweetalert2";
import AlojamientoSkeletonCard from "../loadingWrapper/AccommodationSkeleton.jsx"

function ReservationCardHorizontal({ reserva }) {
  const { obtenerUsuario, setRecargarReservas } = useMisReservasContext();
  let esHuesped = null
  if(obtenerUsuario()){
    esHuesped = obtenerUsuario().tipo === "huesped" ? true : false;
  }
  const [modalEditarAbierto, setModalEditarAbierto] = useState(false);

  const {
    alojamiento,
    cantHuespedes,
    estado,
    fechaAlta,
    huesped,
    id,
    precioPorNoche,
    rangoFechas,
  } = reserva;

  const [elAlojamiento, setAlojamiento] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [motivo, setMotivo] = useState("");
  const [accionPendiente, setAccionPendiente] = useState(null);

  useEffect(() => {
    const fetchAlojamiento = async () => {
      const data = await getAccommodationById(alojamiento);
      setAlojamiento(data);
    };

    fetchAlojamiento();
  }, [alojamiento]);

  if (!elAlojamiento) 
    return (
      <AlojamientoSkeletonCard/>
    )
    
  const abrirModal = (accion) => {
    setAccionPendiente(accion);
    setIsModalOpen(true);
  };

  const esHoyLaReserva = () => {
    const hoy = new Date()
    const fechaInicioDeReserva = new Date(rangoFechas.fechaInicio)
    return hoy.getFullYear() === fechaInicioDeReserva.getFullYear() 
      && hoy.getMonth() === fechaInicioDeReserva.getMonth()
      && hoy.getDay() === fechaInicioDeReserva.getDay()
  }

  const confirmarAccion = async () => {
    if (accionPendiente === "cancelar") {      
      await cancelarReserva(id, { motivo });
      setRecargarReservas(true);
    } else if (accionPendiente === "rechazar") {
      await rechazarReserva(reserva._id, { motivo });
      setRecargarReservas(true);
    }
    cerrarModal();
  };

  const cerrarModal = () => {
    setIsModalOpen(false);
    setMotivo("");
    setAccionPendiente(null);
  };

  const handleConfirmarReserva = (unId) => {
    confirmarReserva(unId);
    setRecargarReservas(true);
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

  const mostrarBotonesHuesped =
    estado !== "cancelada" && estado !== "rechazada";
  const mostrarBotonesAnfitrion =
    estado === "pendiente" || estado === "confirmada";

  const cantDias = () => {
    const fechaInicio = new Date(rangoFechas.fechaInicio);
    const fechaFin = new Date(rangoFechas.fechaFin);
    const diferenciaEnMs = Math.abs(fechaInicio - fechaFin);
    const dias = Math.floor(diferenciaEnMs / (1000 * 60 * 60 * 24));
    return dias;
  };

  return (
    <section className="reservation-cardHorizontal">
      <div className="reservation-image-containerHorizontal">
        <AccomodationImage foto={elAlojamiento.fotos[0]} />
      </div>

      <div className="reservation-cardHorizontal-info">
        <div className="reservation-cardHorizontal-name-container">
          <h4 className="reservation-cardHorizontal-name">
            {elAlojamiento.nombre}
          </h4>

          <h5 className="reservation-cardHorizontal-cantHuespedes-text">
            <FaHome /> {cantHuespedes} Huespedes
          </h5>

          <h5>
            <FaMapMarkerAlt /> {elAlojamiento.direccion.calle}{" "}
            {elAlojamiento.direccion.altura},{" "}
            {elAlojamiento.direccion.ciudad.nombre}
          </h5>

          <h5>
            {rangoFechas.fechaInicio.split("T")[0]} -{" "}
            {rangoFechas.fechaFin.split("T")[0]}
          </h5>

          {/* Indicador de estado */}
          {estado === "pendiente" && (
            <Tag
              icon={<FaClock />}
              color="warning"
              style={{ marginTop: "5px" }}
            >
              &nbsp;Pendiente de confirmación
            </Tag>
          )}

          {estado === "confirmada" && (
            <Tag color="blue" style={{ marginTop: "5px" }}>
              Confirmada
            </Tag>
          )}

          {estado === "rechazada" && (
            <Tag color="red" style={{ marginTop: "5px" }}>
              Rechazada
            </Tag>
          )}

          {estado === "cancelada" && (
            <Tag color="gray" style={{ marginTop: "5px" }}>
              Cancelada por el huésped
            </Tag>
          )}
        </div>

        <div className="reservation-cardHorizontal-details">
          {/* Acciones según usuario y estado */}
          {esHuesped && mostrarBotonesHuesped && (
            <>
              <button
                onClick={() => abrirModal("cancelar")}
                className="reservation-cardHorizontal-button-cancel"
              >
                Cancelar reserva
              </button>

              <button
                onClick={() => setModalEditarAbierto(true)}
                className="reservation-cardHorizontal-button-modify"
                style={{
                  backgroundColor: "#003580",
                  color: "white",
                  marginLeft: "10px",
                }}
              >
                Modificar reserva
              </button>
            </>
          )}

          {!esHuesped && mostrarBotonesAnfitrion && (
            <>
              <button
                onClick={() => abrirModal("rechazar")}
                className="reservation-cardHorizontal-button-cancel"
              >
                Rechazar
              </button>
              {estado === "pendiente" && (
                <button
                  onClick={() => {
                    handleConfirmarReserva(reserva._id);
                    Swal.fire({
                      icon: "success",
                      title: `¡Reserva confirmada!`,
                      text: "Se le comunicará al huesped la confirmación",
                      confirmButtonColor: "#003580",
                    });
                  }}
                  className="reservation-cardHorizontal-button-confirm"
                >
                  Confirmar
                </button>
              )}
            </>
          )}

          <h4 className="reservation-cardHorizontal-price">
            {handlePrice(elAlojamiento.moneda)}
            {precioPorNoche * cantDias()}
          </h4>
        </div>
      </div>

      {/* MODAL DE MOTIVO */}
      <Modal
        title="Ingresá el motivo"
        open={isModalOpen}
        onOk={async () => {
          try {
            await confirmarAccion();
            Swal.fire({
              icon: "success",
              title: `¡Reserva ${
                accionPendiente === "cancelar" ? "cancelada" : "rechazada"
              } correctamente!`,
              text: `Se comunicarán los cambios al ${
                accionPendiente === "cancelar" ? "anfitrión" : "huesped"
              }`,
              confirmButtonColor: "#003580",
            });
          } catch(error) {
            if(esHoyLaReserva()) {
              cerrarModal();
              Swal.fire({
                icon: 'error',
                title: 'Ups!',
                text: '¡No puede cancelar el mismo día que inicia la reserva!',
                confirmButtonColor: '#003580'
              })
            } 
            else {
              cerrarModal();
              Swal.fire({
                icon: 'error',
                title: 'Ocurrió un error',
                text: 'No se pudo cancelar la reserva. Intenta nuevamente más tarde.',
                confirmButtonColor: '#003580'
              })
            }
        }
        }}
        onCancel={() => {
          cerrarModal();
        }}
        okText={`${
          accionPendiente === "cancelar"
            ? "Cancelar reserva"
            : "Rechazar reserva"
        }`}
        cancelText="Volver"
        okButtonProps={{
          style: {
            backgroundColor: "#003580",
            color: "#fff",
          },
        }}
        cancelButtonProps={{
          style: {
            backgroundColor: "#bb0000c7",
            color: "#fff",
          },
        }}
      >
        <Input.TextArea
          rows={4}
          placeholder={`Motivo de la ${
            accionPendiente === "cancelar" ? "cancelación" : "rechazo"
          }`}
          value={motivo}
          onChange={(e) => setMotivo(e.target.value)}
        />
      </Modal>
      <EditarReservaModal
        alojamiento={elAlojamiento}
        open={modalEditarAbierto}
        onCancel={() => setModalEditarAbierto(false)}
        reserva={reserva}
        onSubmit={(nuevaData) => {
          Swal.fire({
            icon: "success",
            title: `¡Reserva modificada correctamente!`,
            text: "Gracias por comunicar los cambios",
            confirmButtonColor: "#003580",
          });
          reserva.rangoFechas = nuevaData.rangoFechas;
          reserva.cantHuespedes = nuevaData.cantHuespedes;
          setModalEditarAbierto(false);
        }}
        usuarioId={obtenerUsuario() ? obtenerUsuario().id : null}
      />
    </section>
  );
}

export default ReservationCardHorizontal;
