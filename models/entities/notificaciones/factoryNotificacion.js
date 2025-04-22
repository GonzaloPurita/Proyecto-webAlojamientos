import { EstadoReserva } from "../enums/estadoReserva.js"
import { Notificacion } from "./notificacion.js"

class FactoryNotificacion { 
    static crearSegunReserva(reserva) {
        //TODO: Correccion - Delegar mejor en otros métodos privados; calculos de receptor, motivo y mensaje. Solo orquestación de pasos. -Resolver el hardcodeo de string en Factory. ¿Si lo devolvemos en inglés y no en español, 
        const receptor = reserva.estado == EstadoReserva.CONFIRMADA ? reserva.huespedReservador : reserva.alojamiento.anfitrion
        const motivo = reserva.motivoDeCancelacion()
        let mensaje = null
        switch(reserva.estado) {
            case EstadoReserva.PENDIENTE:
                mensaje = `¡${reserva.nombreDeReservador()} realizó una reserva para el ${reserva.fechaInicialEnArg()} de ${reserva.cantDiasEstadia()} dias en ${reserva.nombreDeAlojamiento()}!`
            break

            case EstadoReserva.CONFIRMADA:
                mensaje = `¡Tu reserva para el ${reserva.fechaInicialEnArg()} en ${reserva.nombreDeAlojamiento()} fue confirmada!`
            break

            case EstadoReserva.CANCELADA: 
                mensaje = `¡${reserva.nombreDeReservador()} canceló la reserva del ${reserva.fechaInicialEnArg()} en ${reserva.nombreDeAlojamiento()} debido a: ${!motivo? "Sin motivo" : motivo}`
            break

            default:
                throw new Error ("Estado de la reserva desconocido")
        }
        const notificacion = new Notificacion(mensaje, receptor)
        return notificacion
    }
}

export {FactoryNotificacion}