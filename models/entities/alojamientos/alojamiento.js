import { Moneda} from "../enums/moneda.js"
import { Caracteristica } from "../enums/caracteristica.js"
import { estaEntreEstricto } from "../../utils/funciones.js";
import { esDeLaClase, esNoNuloNiUndefined, esNumeroPositivo, esString, esValorDelEnum, sonDeLaClase } from "../../../validadores/validadores.js"
import { Reserva } from "../reservas/reserva.js";
import { Foto } from "../foto.js"
import { Usuario } from "../usuario.js"
import { Direccion } from "../lugares/direccion.js"
import {EstadoReserva} from "../enums/estadoReserva.js"

class Alojamiento {
    anfitrion
    nombre
    descripcion
    precioPorNoche
    moneda
    horarioCheckIn
    horarioCheckOut
    direccion
    cantHuespedes
    caracteristicas
    reservas
    fotos

    constructor(anfitrion, nombre, direccion) { 
        esNoNuloNiUndefined(this.constructor.name, anfitrion, nombre, direccion) // This.constructor.name permite que se pueda saber el nombre de la clase antes de que rompa por un valor nulo
        esString(nombre)
        this.anfitrion = anfitrion
        this.nombre = nombre
        this.direccion = direccion
        this.caracteristicas = [] 
        this.reservas = []
        this.fotos = []
    }

    agregarReserva(reserva) {
        this.reservas.push(reserva)
    }

    agregarCaracteristica(caracteristica) {
        esValorDelEnum(Caracteristica, caracteristica)
        this.caracteristicas.push(caracteristica)
    } 

    agregarTodaCaracteristica(caracteristicas){
        caracteristicas.forEach(c => this.agregarCaracteristica(c))
    }

    agregarFoto(foto) {
        esDeLaClase(Foto, foto)
        this.fotos.push(foto)
    }

    reservasEnPie() {
        const reservasEnPie = this.reservas.filter(reserva => !reserva.elEstadoEs(EstadoReserva.CANCELADA) && !reserva.elEstadoEs(EstadoReserva.RECHAZADA))
        return reservasEnPie
    }

    estasDisponibleEn(rangoConsultado) {
        return this.reservasEnPie().every(reserva => {
            const resultado = !reserva.rangoFechas.coincideCon(rangoConsultado)
            return resultado
        })
    }
    
    tuPrecioEstaDentroDe(valorMinimo, valorMaximo) {
        esNumeroPositivo(valorMaximo, valorMinimo)
        return estaEntreEstricto(this.precioPorNoche, valorMinimo, valorMaximo)
    }

    tenesCaracteristica(caracteristica) {
        esValorDelEnum(Caracteristica, caracteristica)
        return this.caracteristicas.includes(caracteristica)
    }

    puedenAlojarse(cantHuespedes) {
        esNumeroPositivo(cantHuespedes)
        return cantHuespedes <= this.cantHuespedes
    }

    nombreAnfitrion() {
        return this.anfitrion.nombre
    }

    seSituaEn(ubicacion) { // Consideramos que no es un code smell ya que es necesario este pasamano
        return this.direccion.perteneceA(ubicacion)
    } // ToDo: no se termino de cerrar la idea

    agregarTodaFoto(fotos) {
        fotos.forEach(f => this.agregarFoto(f))
    }

    agregarTodaReserva(reservas){
        reservas.forEach(r => this.agregarReserva(r))
    }
}

export {Alojamiento}