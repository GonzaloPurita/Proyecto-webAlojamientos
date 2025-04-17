import { EstadoReserva } from "../../utils/enums.js"
import { Notificacion } from "./notificacion.js"

class FactoryNotificacion { 
    crearSegunReserva(reserva) {
        const receptor = reserva.estado == EstadoReserva.CONFIRMADA ? reserva.huespedReservador : reserva.alojamiento.anfitrion
        const motivo = reserva.motivoDeCancelacion()
        let mensaje = null
        switch(reserva.estado) {
            case EstadoReserva.PENDIENTE:
                mensaje = `¡${reserva.nombreDeReservador()} realizó una reserva para el ${reserva.fechaInicialEnArg()} de ${reserva.cantDiasEstadia()} dias en ${reserva.nombreDeAnfitrion()}!`
            break

            case EstadoReserva.CONFIRMADA:
                mensaje = `¡Tu reserva para el ${reserva.fechaInicialEnArg()} en ${reserva.nombreDeAlojamiento} fue confirmada!`
            break

            case EstadoReserva.CANCELADA: 
                mensaje = `¡${reserva.nombreDeReservador()} canceló la reserva del ${reserva.fechaInicialEnArg()} en ${reserva.nombreDeAlojamiento()} debido a: ${!motivo? "Sin motivo" : motivo}`
            break // ToDo: CREO q se puede hacer con el ?? la eleccion del motivo, pero ya me tengo que ir

            default:
                throw new Error ("Estado de la reserva desconocido")
        }
        const notificacion = new Notificacion(mensaje, receptor)
        return notificacion
    }
}

export {FactoryNotificacion}