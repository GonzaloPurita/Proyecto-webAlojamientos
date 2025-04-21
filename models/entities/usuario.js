import { CambioEstadoReserva } from "./reservas/cambioEstadoReserva.js"
import { TipodeUsuario} from "../utils/enums.js"
import { EstadoReserva} from "../utils/enums.js"
import { Reserva} from "./reservas/reserva.js"


class Usuario {
    #nombre
    #email
    #tipo
    
    constructor (nombre, email, tipo) {
        if(!nombre || !email || !tipo) throw new Error ("Faltan datos obligatorios del alojamiento") //TODO: Correccion - Validacion enum
        this.#nombre = nombre
        this.#email = email // TODO: Correccion - Validar email - VALIDADORES - Validación en profunidad: desconfiar del front
        this.#tipo = tipo
    }
    
    get nombre() {return this.#nombre}
}

export {Usuario}