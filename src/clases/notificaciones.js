class Notificacion {
    #mensaje
    #usuario
    #fechaAlta
    #leida
    #fechaLeida
    
    constructor(mensaje, usuario) {
        this.#mensaje = mensaje
        this.#usuario = usuario
        this.#fechaAlta = new Date()
        this.#leida = false
    }
    
    marcarComoLeida() {
        this.#leida = true
        this.#fechaLeida = new Date()
    }

}

class FactoryNotificacion {
    crearSegunReserva(reserva, motivo) {// TODO: Revisar parametro motivo
        const receptor = reserva.estado == CONFIRMADA ? reserva.huespedReservador : reserva.alojamiento.anfitrion
        const mensaje = null
        switch(reserva.estado){
            case PENDIENTE:
            mensaje = `¡${reserva.huespedReservador.nombre} realizó una reserva para el ${reserva.rangoDeFechas.fechaInicio} de ${reserva.rangoDeFechas.cantDias()} dias en ${reserva.alojamiento.nombre}!`;
            break

            case CONFIRMADA:
            mensaje = `¡Tu reserva para el ${reserva.rangoDeFechas.fechaInicio} en ${reserva.alojamiento.nombre} fue confirmada!`;
            break

            case CANCELADA: 
            mensaje = `¡${reserva.huespedReservador.nombre} canceló la reserva del ${reserva.rangoDeFechas.fechaInicio} en ${reserva.alojamiento.nombre} debido a: ${!motivo ? "Sin motivo" : motivo}`; //TODO: MOTIVO de donde sale
            break
        }
        const notificacion = new Notificacion(mensaje, receptor)    
        receptor.recibirNotificacion(notificacion)
    }
}