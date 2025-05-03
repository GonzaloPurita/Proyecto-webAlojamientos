import { esDeLaClase, esNoNuloNiUndefined, esNumeroPositivo, esValorDelEnum, sonDeLaClase } from "../../../validadores/validadores.js"
import { Alojamiento } from "../alojamiento.js"
import { FactoryNotificacion } from "../notificaciones/factoryNotificacion.js"
import { RangoFechas } from "../rangoFechas.js"
import { CambioEstadoReserva } from "./cambioEstadoReserva.js"
import { Usuario } from "../usuario.js"
import { EstadoReserva } from "../enums/estadoReserva.js"
class Reserva {
    #id
    #fechaAlta
    #huespedReservador
    #cantHuespedes
    #alojamiento
    #rangoFechas
    #estado
    #precioPorNoche
    #cambiosDeEstados
    
    constructor(huespedReservador, alojamiento, rangoFechas) { //TODO: Correccion - Constructor
        esNoNuloNiUndefined(this.constructor.name, huespedReservador, alojamiento, rangoFechas)
        sonDeLaClase([huespedReservador, alojamiento, rangoFechas], [Usuario, Alojamiento, RangoFechas])  //TODO: les parece mejor asi o de forma individual? De esta forma cada vez que querramos agregar un nuevo atributo a la reserva tenemos que agregarlo en el constructor y en el validador de la clase
        this.#fechaAlta = new Date()
        this.#huespedReservador = huespedReservador //TODO: Correccion - Es Instancia usuario?
        this.#alojamiento = alojamiento
        this.#rangoFechas = rangoFechas 
        this.#cambiosDeEstados = []
        // Todo: la capa superior va a tener que llamar a actualizarEstado(EstadoReserva.PENDIENTE)
    }
    
    actualizarEstado(nuevoEstado) {
        esValorDelEnum(EstadoReserva, nuevoEstado)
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

    get id() {
        return this.#id
    }

    set id(id) {
        esNumeroPositivo(id)
        this.#id = id
    }

    get cantHuespedes() {
        return this.#cantHuespedes
    }

    set cantHuespedes(cantHuespedes) {
        esNumeroPositivo(cantHuespedes)
        this.#cantHuespedes = cantHuespedes
    }

    set precioPorNoche(precioPorNoche) {
        esNumeroPositivo(precioPorNoche)
        this.#precioPorNoche = precioPorNoche
    }

    set rangoFechas(rangoFechas) {
        esDeLaClase(RangoFechas, rangoFechas)
        this.#rangoFechas = rangoFechas
    }

    set huespedReservador(huespedReservador) {
        esDeLaClase(Usuario, huespedReservador)
        this.#huespedReservador = huespedReservador
    }

    set alojamiento(alojamiento) {
        esDeLaClase(Alojamiento, alojamiento)
        this.#alojamiento = alojamiento
    }

    agregarCambiosDeEstado(cambioDeEstado) {
        esDeLaClase(CambioEstadoReserva, cambioDeEstado)
        this.#cambiosDeEstados.push(cambioDeEstado)
    }

    elEstadoEs(estado) {
        esValorDelEnum(EstadoReserva, estado)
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

    idDeAlojamiento() {
        return this.#alojamiento.id
    }

    idDeReservador() {
        return this.#huespedReservador.id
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