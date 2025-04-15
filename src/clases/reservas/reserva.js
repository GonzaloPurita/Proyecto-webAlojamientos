import {FactoryNotificacion} from "../notificaciones/factoryNotificacion.js"

class Reserva {
    #fechaAlta
    #huespedReservador
    #cantHuespedes
    #alojamiento
    #rangoFechas
    #estado
    #precioPorNoche

    constructor(huespedReservador, cantHuespedes, alojamiento, rangoFechas, precioPorNoche) {
        if(!huespedReservador || !cantHuespedes || !alojamiento || !rangoFechas || !precioPorNoche)
            throw new Error("Faltan datos obligatorios del alojamiento")
        
        this.#fechaAlta = new Date()
        this.#huespedReservador = huespedReservador
        this.#cantHuespedes = cantHuespedes
        this.#alojamiento = alojamiento
        this.#rangoFechas = rangoFechas
        this.#precioPorNoche = precioPorNoche
    }

    actualizarEstado(nuevoEstado) { // TODO: revisar pq se grafica este setter (es su unico comportamiento?)
        if(typeof nuevoEstado !== 'enum') throw new Error ("Estado inválido")
        this.#estado = nuevoEstado  // Leonel Arian Contreras Pisano cree q hay magia
    }

    // notificarCambioEstado(motivo) {
    //     const factory = new FactoryNotificacion()
    //     factory.crearSegunReserva(this, motivo)
    // }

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

    elEstadoEs(estado) {
        if(typeof nuevoEstado !== 'enum') throw new Error ("Estado inválido")
        return this.#estado == estado // Todo esto es un type check
    }

}

export {Reserva}