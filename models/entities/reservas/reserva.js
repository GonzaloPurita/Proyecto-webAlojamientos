import { esDeLaClase, esNoNuloNiUndefined, esNumeroPositivo, esValorDelEnum, sonDeLaClase } from "../../../validadores/validadores.js"
import { Alojamiento } from "../alojamientos/alojamiento.js"
import { FactoryNotificacion } from "../notificaciones/factoryNotificacion.js"
import { RangoFechas } from "../rangoFechas.js"
import { CambioEstadoReserva } from "./cambioEstadoReserva.js"
import { Usuario } from "../usuario.js"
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
        // comente lo de abajo porque en el service de la reserva no le estoy guardando un huespedReservador como entidad Usuario, le stoy guardando el documento de la BD
        //sonDeLaClase([huespedReservador, alojamiento, rangoFechas], [Usuario, Alojamiento, RangoFechas])  //TODO: les parece mejor asi o de forma individual? De esta forma cada vez que querramos agregar un nuevo atributo a la reserva tenemos que agregarlo en el constructor y en el validador de la clase
        this.fechaAlta = new Date()
        this.huespedReservador = huespedReservador //TODO: Correccion - Es Instancia usuario?
        this.alojamiento = alojamiento
        this.rangoFechas = rangoFechas 
        // Todo: la capa superior va a tener que llamar a actualizarEstado(EstadoReserva.PENDIENTE)
    }
    
    actualizarEstado(nuevoEstado) {
        esValorDelEnum(EstadoReserva, nuevoEstado)
        this.estado = nuevoEstado
        return nuevoEstado
    }

    elEstadoEs(estado) {
        esValorDelEnum(EstadoReserva, estado)
        return this.estado == estado // Todo esto es un type check
        return this.estado == estado // Todo esto es un type check
    }

    nombreDeAnfitrion() {
        return this.alojamiento.nombreAnfitrion()
        return this.alojamiento.nombreAnfitrion()
    }

    nombreDeReservador() {
        return this.huespedReservador.nombre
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

    motivoDeCancelacion() {
        if(this.cambiosDeEstados.length === 0) 
        if(this.cambiosDeEstados.length === 0) 
            return "no hay motivo" //TODO: Correccion - Hardcodeo de no hay motivo
        else
        return this.cambiosDeEstados[this.cambiosDeEstados.length - 1].motivo //no existe last() nativamente
        return this.cambiosDeEstados[this.cambiosDeEstados.length - 1].motivo //no existe last() nativamente
    }

    fechaInicialEnArg() {
        return this.rangoFechas.fechaInicialArg()
        return this.rangoFechas.fechaInicialArg()
    }

    cantDiasEstadia() {
        return this.rangoFechas.cantDias()
        return this.rangoFechas.cantDias()
    }

}

export {Reserva}