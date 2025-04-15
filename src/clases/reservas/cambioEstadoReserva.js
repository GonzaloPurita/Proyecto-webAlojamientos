import { Reserva } from "./reserva.js"

class CambioEstadoReserva {
    #fecha
    #estado
    #reserva
    #motivo
    #usuario

    constructor(estado, reserva, usuario) {
        if (!estado || !reserva || !usuario)
            throw new Error("Faltan datos obligatorios del CambioEstadoReserva")

        this.#fecha = new Date()
        this.#estado = estado
        this.#reserva = reserva
        this.#usuario = usuario
    }
    
    set motivo(nuevoMotivo) {
        this.#motivo = nuevoMotivo
    }

    cambiarEstadoReserva() {
        this.#reserva.actualizarEstado(this.#estado) // TODO: Revisar parametro motivo && la eliminacion de la reserva cancelada
        this.#reserva.notificarCambioEstado(this.#motivo)
    }

    get usuario() {return this.#usuario}

    get reserva() {return this.#reserva}

    get motivo() {return this.#motivo}
}

export {CambioEstadoReserva}