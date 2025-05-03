import { Moneda} from "../enums/moneda.js"
import { Caracteristica } from "../enums/caracteristica.js"
import { estaEntreEstricto } from "../../utils/funciones.js";
import { esDeLaClase, esNoNuloNiUndefined, esNumeroPositivo, esString, esValorDelEnum, sonDeLaClase } from "../../../validadores/validadores.js"
import { Reserva } from "../reservas/reserva.js";
import { Foto } from "../foto.js"
import { Usuario } from "../usuario.js"
import { Direccion } from "../lugares/direccion.js"

class Alojamiento {
    #id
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

    constructor(anfitrion, nombre, direccion) { 
        esNoNuloNiUndefined(this.constructor.name, anfitrion, nombre, direccion) // This.constructor.name permite que se pueda saber el nombre de la clase antes de que rompa por un valor nulo
        esString(nombre)
        sonDeLaClase([anfitrion, direccion], [Usuario, Direccion]) 
        this.#anfitrion = anfitrion
        this.#nombre = nombre
        this.#direccion = direccion

        this.#caracteristicas = [] 
        this.#reservas = []
        this.#fotos = []
    }

    set id(id) {
        this.#id = id
    }

    get id() {
        return this.#id
    }

    set cantHuespedMax(cantHuespuedMax) {
        esNumeroPositivo(cantHuespuedMax)
        this.#cantHuespedMax = cantHuespuedMax
    }

    set moneda(moneda) {
        esValorDelEnum(Moneda, moneda)
        this.#moneda = moneda // ToDo: validacion de enum
    }

    set precioPorNoche(precioPorNoche) {
        esNumero(precioPorNoche)
        this.#precioPorNoche = precioPorNoche
    }

    get nombre() {
        return this.#nombre
    }

    get anfitrion() {
        return this.#anfitrion
    }

    get reservas() {
        return this.#reservas
    }

    get precioPorNoche() {return this.#precioPorNoche}

    get direccion() {return this.#direccion}

    agregarReserva(reserva) {
        esDeLaClase(Reserva, reserva)
        this.#reservas.push(reserva)
    }

    agregarCaracteristica(caracteristica) {
        esValorDelEnum(Caracteristica, caracteristica)
        this.#caracteristicas.push(caracteristica)
    } 

    agregarFoto(foto) {
        esDeLaClase(Foto, foto)
        this.#fotos.push(foto)
    }

    #reservasEnPie() {
        return this.#reservas.filter(reserva => !reserva.elEstadoEs(EstadoReserva.CANCELADA))
    }

    estasDisponibleEn(rangoConsultado) {
        esDeLaClase(Date, rangoConsultado)
        return this.#reservasEnPie().every(reserva => !reserva.rangoFechas.coincideCon(rangoConsultado))
    }
    
    tuPrecioEstaDentroDe(valorMinimo, valorMaximo) {
        esNumeroPositivo(valorMaximo, valorMinimo)
        return estaEntreEstricto(this.#precioPorNoche, valorMinimo, valorMaximo)
    }

    tenesCaracteristica(caracteristica) {
        esValorDelEnum(Caracteristica, caracteristica)
        return this.#caracteristicas.includes(caracteristica)
    }

    puedenAlojarse(cantHuespedes) {
        esNumeroPositivo(cantHuespedes)
        return cantHuespedes <= this.#cantHuespedMax
    }

    nombreAnfitrion() {
        return this.#anfitrion.nombre
    }

    seSituaEn(ubicacion) { // Consideramos que no es un code smell ya que es necesario este pasamano
        return this.#direccion.perteneceA(ubicacion)
    } // ToDo: no se termino de cerrar la idea

}

export {Alojamiento}