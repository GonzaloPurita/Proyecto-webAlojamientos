import { EstadoReserva } from "../../utils/enums.js"
import { Notificacion } from "./notificacion.js"

class FactoryNotificacion { 
    crearSegunReserva(cambioEstadoReserva) {
        const receptor = cambioEstadoReserva.reserva.estado == EstadoReserva.CONFIRMADA ? 
                        cambioEstadoReserva.reserva.huespedReservador : cambioEstadoReserva.reserva.alojamiento.anfitrion
        
        const rangoFechasReserva = cambioEstadoReserva.reserva.rangoFechas
        let mensaje = null
        switch(reserva.estado) {
            case EstadoReserva.PENDIENTE:
            mensaje = `¡${cambioEstadoReserva.usuario.nombre} realizó una reserva para el ${rangoFechasReserva.fechaInicio.toLocaleDateString('es-AR')} de ${rangoFechasReserva.cantDias()} dias en ${cambioEstadoReserva.reserva.alojamiento.nombre}!`;
            break

            case EstadoReserva.CONFIRMADA:
            mensaje = `¡Tu reserva para el ${rangoFechasReserva.fechaInicio.toLocaleDateString('es-AR')} en ${cambioEstadoReserva.reserva.alojamiento.nombre} fue confirmada!`;
            break

            case EstadoReserva.CANCELADA: 
            mensaje = `¡${cambioEstadoReserva.usuario.nombre} canceló la reserva del ${rangoFechasReserva.fechaInicio.toLocaleDateString('es-AR')} en ${cambioEstadoReserva.reserva.alojamiento.nombre} debido a: ${!cambioEstadoReserva.motivo ? "Sin motivo" : cambioEstadoReserva.motivo}`; //TODO: MOTIVO de donde sale
            break

            default:
                throw new Error ("Estado de la reserva desconocido")
            break
        }
        const notificacion = new Notificacion(mensaje, receptor) 
        receptor.recibirNotificacion(notificacion)
    }
}

export {FactoryNotificacion}