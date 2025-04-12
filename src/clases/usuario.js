class Usuario {
    #nombre
    #email
    #tipo
    #notificacionesPendientes
    #reservas
    
    constructor (nombre, email, tipo) {
        this.#nombre = nombre
        this.#email = email
        this.#tipo = tipo
        this.#notificacionesPendientes = []
        this.#reservas = []
    }
    
    recibirNotificacion(notificacion) {
        this.#notificacionesPendientes.push(notificacion)
    }
    
    leerNotificaciones() {
        this.#notificacionesPendientes.forEach(notificacion => notificacion.marcarComoLeida())
        this.#notificacionesPendientes = []
    }

    // Huesped
    realizarReserva(alojamiento, rangoDeFechas, cantHuespedes) { //TODO: typeCheck de usuario
        if(alojamiento.estasDisponibleEn(rangoDeFechas) && alojamiento.puedenAlojarse(cantHuespedes)){
            const fechaDeAlta = new Date()
            const reserva = new Reserva(
                fechaDeAlta, 
                this,
                cantHuespedes,
                alojamiento, 
                rangoDeFechas,
                alojamiento.precioPorNoche
            )
            this.#reservas.push(reserva)
            alojamiento.agregarReserva(reserva)
        }
        //else throw new Error
    }
    
    cancelarReserva(reserva, motivo) { //TODO: typeCheck de usuario
        reserva.actualizarEstado(EstadoReserva.CANCELADA, motivo) // TODO: Revisar parametro motivo && la eliminacion de la reserva cancelada
    }
    
    #eliminarReservasCanceladas() {
        this.#reservas = this.#reservas.filter(reserva => elEstadoEs(EstadoReserva.CANCELADA)) // TODO: Ver cada cuanto tiempo eliminar las reservas canceladas
    }

    // Anfitrion 
    aceptarReserva(reserva) {
        reserva.actualizarEstado(EstadoReserva.CONFIRMADA, null)
    }
}