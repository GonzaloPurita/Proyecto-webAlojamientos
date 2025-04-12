import Moneda from './enums.ts'
import { estaEntre } from './funciones.js'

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

    estasDisponibleEn(rangoConsultado) {
        return this.#reservas.every(reserva => !reserva.rangoDeFechas.coincideCon(rangoConsultado))
    }
    
    tuPrecioEstaDentroDe(valorMinimo, valorMaximo) {
        return valorMinimo <= this.#precioPorNoche && valorMaximo >= this.#precioPorNoche
    }

    tenesCaracteristica(caracteristica) {
        return this.#caracteristicas.includes(caracteristica)
    }

    puedenAlojarse(cantHuespedes) {
        const cantDisponibles = this.#cantHuespedMax - this.#reservas.length()
        return cantHuespedes <= cantDisponibles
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
    #huesped
    #alojamiento
    #rangoFechas
    #estado
    #precioPorNoche
    
    constructor(fechaAlta,huesped,alojamiento,rangoDeFechas,precioPorNoche) {
        this.#fechaAlta = fechaAlta
        this.#huesped = huesped
        this.#alojamiento = alojamiento
        this.#rangoFechas = rangoDeFechas
        this.#precioPorNoche = precioPorNoche
    }

    actualizarEstado(estadoReserva) {
        this.#estado(estadoReserva)
    }

    get rangoFechas() {
        return this.#estado
    }
}

class FactoryNotificacion {
    #crearMensajeSegunEstadoReserva(estado) {
        // TODO
        return true
    }
    crearSegunReserva(reserva) {
        // TODO
        return true
    }
}

class Notificacion {
    
    #mensaje
    #usuario
    #fechaAlta
    #leida
    #fechaLeida
    
    constructor(mensaje, usuario, fechaAlta, leida, fechaLeida) {
        this.#mensaje = mensaje
        this.#usuario = usuario
        this.#fechaAlta = fechaAlta
        this.#leida = leida
        this.#fechaLeida = fechaLeida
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
    
    constructor (nombre, email, tipo ) {
        this.#nombre = nombre
        this.#email = email
        this.#tipo = tipo
    }
}