import { esNoNuloNiUndefined, esValorDelEnum, verificarReservaYaCancelada } from "../../../validadores/validadores.js"
import { EstadoReserva } from "../enums/estadoReserva.js"
class Reserva {
    id
    fechaAlta
    huespedReservador
    cantHuespedes
    alojamiento
    rangoFechas
    precioPorNoche
    
    constructor(huespedReservador, alojamiento, rangoFechas) { //TODO: Correccion - Constructor
        esNoNuloNiUndefined(this.constructor.name, huespedReservador, alojamiento, rangoFechas)
        this.huespedReservador = huespedReservador //TODO: Correccion - Es Instancia usuario?
        this.alojamiento = alojamiento
        this.rangoFechas = rangoFechas 
        // Todo: la capa superior va a tener que llamar a actualizarEstado(EstadoReserva.PENDIENTE)
    }
    
    actualizarEstado(nuevoEstado) {
        if(nuevoEstado == EstadoReserva.CANCELADA){
            verificarReservaYaCancelada(this)
        }
        esValorDelEnum(EstadoReserva, nuevoEstado)
        this.estado = nuevoEstado
        return nuevoEstado
    }

    elEstadoEs(estado) {
        esValorDelEnum(EstadoReserva, estado)
        return this.estado == estado // Todo esto es un type check
    }

    nombreDeAnfitrion() {
        return this.alojamiento.nombreAnfitrion()
    }

    nombreDeReservador() {
        return this.huespedReservador.nombre
    }

    nombreDeAlojamiento() {
        return this.alojamiento.nombre
    }

    idDeAlojamiento() {
        return this.alojamiento.id
    }

    idDeReservador() {
        return this.huespedReservador.id
    }

    fechaInicialEnArg() {
        return this.rangoFechas.fechaInicialArg()
    }

    cantDiasEstadia() {
        return this.rangoFechas.cantDias()
    }

}

export {Reserva}