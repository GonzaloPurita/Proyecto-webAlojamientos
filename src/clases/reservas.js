class Reserva {
    #fechaAlta
    #huespedReservador
    #cantHuespedes
    #alojamiento
    #rangoFechas
    #estado
    #precioPorNoche
    
    constructor(fechaAlta,huespedReservador, cantHuespedes, alojamiento,rangoDeFechas, precioPorNoche) {
        this.#fechaAlta = fechaAlta
        this.#huespedReservador = huespedReservador
        this.#cantHuespedes = cantHuespedes
        this.#alojamiento = alojamiento
        this.#rangoFechas = rangoDeFechas
        this.#precioPorNoche = precioPorNoche
        this.actualizarEstado(EstadoReserva.PENDIENTE, null) // TODO: Revisar parametro motivo
    }

    actualizarEstado(nuevoEstado, motivo) { // TODO: Revisar parametro motivo
        this.#estado = nuevoEstado
        const factory = new FactoryNotificacion()
        factory.crearSegunReserva(this, motivo) // TODO: Revisar parametro motivo
    }
    
    get rangoFechas() {
        return this.#rangoFechas
    }
    
    get estado() {
        return this.#estado
    }

    elEstadoEs(estado) {
        return this.#estado == estado
    }
    
}

class CambioEstadoReserva {
    #fecha
    #estado
    #reserva
    #motivo
    #usuario

    constructor(fecha, estado, reserva, motivo, usuario) {
        this.#fecha = fecha
        this.#estado = estado
        this.#reserva = reserva
        this.#motivo = motivo
        this.#usuario = usuario
    }
}
export {Reserva, CambioEstadoReserva}