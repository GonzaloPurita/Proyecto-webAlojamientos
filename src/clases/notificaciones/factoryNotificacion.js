import { EstadoReserva} from "../../utils/enums.js"
import { Notificacion} from "./notificacion.js"

class FactoryNotificacion {
    crearSegunReserva(reserva, motivo) {// TODO: Revisar parametro motivo
        const receptor = reserva.estado == EstadoReserva.CONFIRMADA ? reserva.huespedReservador : reserva.alojamiento.anfitrion
        let mensaje = null
        switch(reserva.estado){
            case EstadoReserva.PENDIENTE:
            mensaje = `¡${reserva.huespedReservador.nombre} realizó una reserva para el ${reserva.rangoFechas.fechaInicio.toLocaleDateString('es-AR')} de ${reserva.rangoFechas.cantDias()} dias en ${reserva.alojamiento.nombre}!`;
            break

            case EstadoReserva.CONFIRMADA:
            mensaje = `¡Tu reserva para el ${reserva.rangoFechas.fechaInicio.toLocaleDateString('es-AR')} en ${reserva.alojamiento.nombre} fue confirmada!`;
            break

            case EstadoReserva.CANCELADA: 
            mensaje = `¡${reserva.huespedReservador.nombre} canceló la reserva del ${reserva.rangoFechas.fechaInicio.toLocaleDateString('es-AR')} en ${reserva.alojamiento.nombre} debido a: ${!motivo ? "Sin motivo" : motivo}`; //TODO: MOTIVO de donde sale
            break
        }
        const notificacion = new Notificacion(mensaje, receptor)    
        receptor.recibirNotificacion(notificacion)
    }
}

export {FactoryNotificacion}