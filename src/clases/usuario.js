import { CambioEstadoReserva } from "./reservas/cambioEstadoReserva.js"
import { TipodeUsuario} from "../utils/enums.js"
import { EstadoReserva} from "../utils/enums.js"
import { Reserva} from "./reservas/reserva.js"


class Usuario {
    #nombre
    #email
    #tipo
    
    constructor (nombre, email, tipo) {
        if(!nombre || !email || !tipo) throw new Error ("Faltan datos obligatorios del alojamiento")
        this.#nombre = nombre
        this.#email = email
        this.#tipo = tipo
    }
    
    get nombre() {return this.#nombre}


}

export {Usuario}