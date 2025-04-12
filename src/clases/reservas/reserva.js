import {FactoryNotificacion} from "../notificaciones/factoryNotificacion.js"
class Reserva {
    #fechaAlta
    #huespedReservador
    #cantHuespedes
    #alojamiento
    #rangoFechas
    #estado
    #precioPorNoche
    
    constructor(fechaAlta, huespedReservador, cantHuespedes, alojamiento, rangoFechas, precioPorNoche) {
        this.#fechaAlta = fechaAlta
        this.#huespedReservador = huespedReservador
        this.#cantHuespedes = cantHuespedes
        this.#alojamiento = alojamiento
        this.#rangoFechas = rangoFechas
        this.#precioPorNoche = precioPorNoche
    }

    actualizarEstado(nuevoEstado) { // TODO: Revisar parametro motivo
        this.#estado = nuevoEstado
    }

    notificarCambioEstado(motivo){
        const factory = new FactoryNotificacion()
        factory.crearSegunReserva(this, motivo) // TODO: Revisar parametro motivo
    }
    
    get huespedReservador() {
        return this.#huespedReservador
    }
    
    get rangoFechas() {
        return this.#rangoFechas
    }
    
    get estado() {
        return this.#estado
    }
    
    get alojamiento() {
        return this.#alojamiento
    }

    set estado(nuevoEstado){
        this.#estado = nuevoEstado
    }

    elEstadoEs(estado) {
        return this.#estado == estado
    }
    
}

export {Reserva}