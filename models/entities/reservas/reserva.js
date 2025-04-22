import { FactoryNotificacion } from "../notificaciones/factoryNotificacion.js"
import { CambioEstadoReserva } from "./cambioEstadoReserva.js"
class Reserva {
    #fechaAlta
    #huespedReservador
    #cantHuespedes
    #alojamiento
    #rangoFechas
    #estado
    #precioPorNoche
    #cambiosDeEstados
    
    constructor(huespedReservador, alojamiento, rangoFechas) { //TODO: Correccion - Constructor
        if(!huespedReservador || !alojamiento || !rangoFechas)
            throw new Error("Faltan datos obligatorios del alojamiento")
        this.#fechaAlta = new Date()
        this.#huespedReservador = huespedReservador //TODO: Correccion - Es Instancia usuario?
        this.#alojamiento = alojamiento
        this.#rangoFechas = rangoFechas 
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

    set cantHuespedes(cantHuespedes) {
        if(typeof cantHuespedes !== 'number')
            throw new Error("Cantidad de Huespedes no es un número!")
        this.#cantHuespedes = cantHuespedes
    }

    set precioPorNoche(precioPorNoche) {
        if(typeof precioPorNoche !== 'number')
            throw new Error("Cantidad de Huespedes no es un precio!")
        this.#precioPorNoche = precioPorNoche
    }

    agregarCambiosDeEstado(cambioDeEstado) {
        if(!(estado instanceof CambioEstadoReserva))
            throw new Error("Instancia de Estado inválida")
        this.#cambiosDeEstados.push(cambioDeEstado)
    }

    elEstadoEs(estado) {
        if(!(Object.values(EstadoReserva).includes(estado))) 
            throw new Error ("Estado de la reserva inválido")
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