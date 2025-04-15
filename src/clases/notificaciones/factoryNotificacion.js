import { EstadoReserva } from "../../utils/enums.js"
import { Notificacion } from "./notificacion.js"

class FactoryNotificacion { 
    crearSegunReserva(reserva) {
        const receptor = reserva.estado == EstadoReserva.CONFIRMADA ? reserva.huespedReservador : reserva.alojamiento.anfitrion
        
        const nombreAnfitrion = reserva.alojamiento.anfitrion.nombre
        const nombreHuespedReservador = reserva.huespedReservador.nombre
        const fechaInicio = reserva.rangoFechas.fechaInicio.toLocaleDateString('es-AR')
        const cantidadDias = reserva.rangoFechas.cantDias()
        const nombreAlojamiento = reserva.alojamiento.nombre
        const motivo = reserva.cambiosDeEstados.last().motivo

        let mensaje = null
        switch(reserva.estado) {
            case EstadoReserva.PENDIENTE:
                mensaje = `¡${nombreHuespedReservador} realizó una reserva para el ${fechaInicio} de ${cantidadDias} dias en ${nombreAnfitrion}!`
            break

            case EstadoReserva.CONFIRMADA:
                mensaje = `¡Tu reserva para el ${fechaInicio} en ${nombreAlojamiento} fue confirmada!`
            break

            case EstadoReserva.CANCELADA: 
                mensaje = `¡${nombreHuespedReservador} canceló la reserva del ${fechaInicio} en ${nombreAlojamiento} debido a: ${!motivo ? "Sin motivo" : motivo}`
            break

            default:
                throw new Error ("Estado de la reserva desconocido")
        }
        const notificacion = new Notificacion(mensaje, receptor)
        return notificacion
    }
}

export {FactoryNotificacion}