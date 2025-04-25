import { esDeLaClase, esNoNuloNiUndefined, esValorDelEnum } from "../../../validadores/validadores"
import { EstadoReserva } from "../enums/estadoReserva.js"
import { Usuario } from "../usuario.js"
import { Reserva } from "../reservas/reserva.js"

class CambioEstadoReserva {
    #fecha
    #estado
    #reserva
    #motivo
    #usuario

    constructor(estado, reserva, usuario) {
        esNoNuloNiUndefined(this.constructor.name, estado, reserva, usuario)
        esValorDelEnum(EstadoReserva, estado)
        esDeLaClase(Reserva, reserva)
        esDeLaClase(Usuario, usuario)
        this.#fecha = new Date()
        this.#estado = estado
        this.#reserva = reserva
        this.#usuario = usuario
    }
    
    set motivo(nuevoMotivo) {
        esString(nuevoMotivo)
        this.#motivo = nuevoMotivo
    }

    get usuario() {return this.#usuario}

    get reserva() {return this.#reserva}

    get motivo() {return this.#motivo}
}

export {CambioEstadoReserva}