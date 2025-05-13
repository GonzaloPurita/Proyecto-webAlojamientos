import { Moneda} from "./enums/moneda.js"
import { Caracteristica } from "./enums/caracteristica.js"
import { esDeLaClase, esNoNuloNiUndefined, esNumeroPositivo, esValorDelEnum, esString, sonDeLaClase } from "../../validadores/validadores.js"
import { Reserva } from "./reservas/reserva.js";
import { Foto } from "./foto.js"
import { Usuario } from "./usuario.js"
import { Direccion } from "./lugares/direccion.js"

class Alojamiento {
    id
    anfitrion
    nombre
    descripcion
    precioPorNoche
    moneda
    horarioCheckIn
    horarioCheckOut
    direccion
    cantHuespedMax
    caracteristicas
    reservas
    fotos

    constructor(anfitrion, nombre, direccion) { 
        esNoNuloNiUndefined(this.constructor.name, anfitrion, nombre, direccion) // This.constructor.name permite que se pueda saber el nombre de la clase antes de que rompa por un valor nulo
        esString(nombre)
        sonDeLaClase([anfitrion, direccion], [Usuario, Direccion]) //TODO: les parece mejor asi o de forma individual? De esta forma cada vez que querramos agregar un nuevo atributo al alojamiento tenemos que agregarlo en el constructor y en el validador de la clase
        this.anfitrion = anfitrion
        this.nombre = nombre
        this.direccion = direccion

        this.caracteristicas = [] 
        this.reservas = []
        this.fotos = []
    }

    agregarReserva(reserva) {
        esDeLaClase(Reserva, reserva)
        this.reservas.push(reserva)
    }

    agregarCaracteristica(caracteristica) {
        esValorDelEnum(Caracteristica, caracteristica)
        this.caracteristicas.push(caracteristica)
    } 

    agregarFoto(foto) {
        esDeLaClase(Foto, foto)
        this.fotos.push(foto)
    }

    #reservasEnPie() {
        return this.reservas.filter(reserva => !reserva.elEstadoEs(EstadoReserva.CANCELADA))
    }

    estasDisponibleEn(rangoConsultado) {
        // if(!(rangoConsultado instanceof RangoFechas))
        //     throw new Error("Instancia de rango a consultar inválida")
        return this.#reservasEnPie().every(reserva => !reserva.rangoFechas.coincideCon(rangoConsultado))
    }
    
    tuPrecioEstaDentroDe(valorMinimo, valorMaximo) {
        if(typeof valorMinimo !== 'number' || typeof valorMaximo !== 'number') throw new Error ("Valores inválidos")
        return estaEntreEstricto(this.precioPorNoche, valorMinimo, valorMaximo)
    }

    tenesCaracteristica(caracteristica) {
        if(!(typeof caracteristica !== 'string' )) throw new Error ("Caracteristica inválida")
        return this.caracteristicas.includes(caracteristica)
    }

    puedenAlojarse(cantHuespedes) {
        //if(typeof cantHuespedes !== 'number') throw new Error ("Valor inválidos")
        return cantHuespedes <= this.cantHuespedMax
    }

    // #eliminarReservasCanceladas() {
    //     this.#reservas = this.#reservas.filter(reserva => !elEstadoEs(EstadoReserva.CANCELADA)) // TODO: Ver cada cuanto tiempo eliminar las reservas canceladas
    // } // YAGNI 

    nombreAnfitrion() {
        return this.anfitrion.nombre
    }
}

export {Alojamiento}