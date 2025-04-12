import Moneda from './enums.ts'
import { estaEntre } from './funciones.js'
import './funciones.js'

class Alojamiento {
    #anfitrion
    #nombre
    #descripcion
    #precioPorNoche
    #moneda
    #horarioCheckIn
    #horarioCheckOut
    #direccion
    #cantHuespedMax
    #caracteristicas
    #reservas
    #fotos

    constructor(anfitrion, nombre, descripcion, precioPorNoche, moneda, horarioCheckIn, 
        horarioCheckOut, direccion, cantHuespedMax, caracteristicas, reservas, fotos) {
        this.#anfitrion = anfitrion
        this.#nombre = nombre
        this.#descripcion = descripcion
        this.#precioPorNoche = precioPorNoche
        this.#moneda = moneda
        this.#horarioCheckIn = horarioCheckIn
        this.#horarioCheckOut = horarioCheckOut
        this.#direccion = direccion
        this.#cantHuespedMax = cantHuespedMax
        this.#caracteristicas = caracteristicas
        this.#reservas = reservas
        this.#fotos = fotos
    }

    #reservasEnPie() {
        return this.#reservas.filter( reserva => elEstadoEs(EstadoReserva.CANCELADA))
    }

    estasDisponibleEn(rangoConsultado) {
        return this.#reservasEnPie().every(reserva => !reserva.rangoDeFechas.coincideCon(rangoConsultado))
    }
    
    tuPrecioEstaDentroDe(valorMinimo, valorMaximo) {
        return estaEntreEstricto(this.#precioPorNoche, valorMinimo, valorMaximo)
    }

    tenesCaracteristica(caracteristica) {
        return this.#caracteristicas.includes(caracteristica)
    }

    puedenAlojarse(cantHuespedes) {
        return cantHuespedes <= this.#cantHuespedMax
    }

    #eliminarReservasCanceladas() {
        this.#reservas = this.#reservas.filter(reserva => elEstadoEs(EstadoReserva.CANCELADA)) // TODO: Ver cada cuanto tiempo eliminar las reservas canceladas
    }
}


class RangoFechas {
    #fechaInicio
    #fechaFin
    
    constructor(fechaInicio, fechaFin) {
        this.#fechaInicio = fechaInicio,
        this.#fechaFin = fechaFin
    }
    
    get fechaInicio() {
        return this.#fechaInicio
    }
    get fechaFin() {
        return this.#fechaFin
    }

    coincideCon(otroRangoDeFechas) {
        return !estaEntre(otroRangoDeFechas.fechaInicio, this.fechaInicio, this.fechaFin) &&
            !estaEntre(otroRangoDeFechas.fechaFin, this.fechaInicio, this.fechaFin)
    }

    cantDias() {
        const diferenciaMs = Math.abs(fechaInicio - fechaFin);
        const dias = Math.floor(diferenciaMs / (1000 * 60 * 60 * 24));
        return dias;
    }
}

class Direccion {
    #calle
    #altura
    #ciudad
    #latitud
    #longitud
    
    constructor(calle, altura, ciudad, latitud, longitud) {
        this.calle = calle
        this.altura = altura
        this.ciudad = ciudad
        this.latitud = latitud
        this.longitud = longitud
    }
    
}

class Ciudad {
    #nombre
    #pais
    
    constructor (nombre, pais) {
        this.#nombre = nombre
        this.#pais = pais
    }
}

class Pais {
    #nombre
    
    constructor(nombre) {
        this.#nombre = nombre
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


class Foto {
    #descripcion
    #path
    
    constructor (descripcion, path) {
        this.#descripcion = descripcion
        this.#path = path
        return this.#path
    }
}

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
