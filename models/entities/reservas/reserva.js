import {FactoryNotificacion} from "../notificaciones/factoryNotificacion.js"

class Reserva {
    #fechaAlta
    #huespedReservador
    #cantHuespedes
    #alojamiento
    #rangoFechas
    #estado
    #precioPorNoche
    #cambiosDeEstados
    
    constructor(huespedReservador, cantHuespedes, alojamiento, rangoFechas, precioPorNoche) { //TODO: Correccion - Constructor
        if(!huespedReservador || !cantHuespedes || !alojamiento || !rangoFechas || !precioPorNoche)
            throw new Error("Faltan datos obligatorios del alojamiento")
        this.#fechaAlta = new Date()
        this.#huespedReservador = huespedReservador //TODO: Correccion - Es Instancia usuario?
        this.#cantHuespedes = cantHuespedes
        this.#alojamiento = alojamiento
        this.#rangoFechas = rangoFechas 
        this.#precioPorNoche = precioPorNoche
        this.#cambiosDeEstados = []
        // Todo: la capa superior va a tener que llamar a actualizarEstado(EstadoReserva.PENDIENTE)
    }
    
    actualizarEstado(nuevoEstado) {
        if(typeof nuevoEstado !== 'string') throw new Error ("Estado inválido")
        this.#estado = nuevoEstado
        const notificacion = FactoryNotificacion.crearSegunReserva(this)
        return notificacion
        // ToDo: Flujo de notificacion prox. entrega !?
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

    agregarCambiosDeEstado(cambioDeEstado) {
        if(!(estado instanceof CambioEstadoReserva))
            throw new Error("Instancia de Estado inválida")
        this.#cambiosDeEstados.push(cambioDeEstado)
    }

    elEstadoEs(estado) {
        if(typeof nuevoEstado !== 'enum') throw new Error ("Estado inválido")
        return this.#estado == estado // Todo esto es un type check
    }

    nombreDeAnfitrion() {
        return this.#alojamiento.nombreAnfitrion()
    }

    nombreDeReservador() {
        return this.#huespedReservador.nombre
    }

    nombreDeAlojamiento() {
        return this.#alojamiento.nombre
    }

    motivoDeCancelacion() {
        if(this.#cambiosDeEstados.length === 0) 
            return "no hay motivo" //TODO: Correccion - Hardcodeo de no hay motivo
        else
        return this.#cambiosDeEstados[this.#cambiosDeEstados.length - 1].motivo //no existe last() nativamente
    }

    fechaInicialEnArg() {
        return this.#rangoFechas.fechaInicialArg()
    }

    cantDiasEstadia() {
        return this.#rangoFechas.cantDias()
    }

}

export {Reserva}