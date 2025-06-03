import { esDeLaClase, esNoNuloNiUndefined, esValorDelEnum } from "../../../validadores/validadores.js"
import { EstadoReserva } from "../enums/estadoReserva.js"
import { Usuario } from "../usuario.js"
import { Reserva } from "./reserva.js"

class CambioEstadoReserva {
    fecha
    estado
    motivo
    reserva
    usuario

    constructor(fecha, estado, reserva, usuario) {
        esNoNuloNiUndefined(this.constructor.name, fecha, estado, reserva, usuario)
        esValorDelEnum(EstadoReserva, estado)
        this.reserva = reserva
        this.fecha = fecha
        this.estado = estado
        this.usuario = usuario
    }
}

export {CambioEstadoReserva}