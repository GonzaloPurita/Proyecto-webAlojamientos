import { esDeLaClase, esNoNuloNiUndefined } from "../../../validadores/validadores.js"
import { Usuario } from "../usuario.js"
class Notificacion {
    #mensaje
    #usuario
    #fechaAlta
    #leida
    #fechaLeida
    
    constructor(mensaje, usuario) {
        esNoNuloNiUndefined(this.constructor.name, mensaje, usuario)
        esDeLaClase(Usuario, usuario)
        esString(mensaje)
        this.#mensaje = mensaje
        this.#usuario = usuario
        this.#fechaAlta = new Date() //TODO: Las fechas se inicializan siempre como hoy?
        this.#leida = false
    }
    
    marcarComoLeida() {
        this.#leida = true
        this.#fechaLeida = new Date()
    }

    get mensaje() {
        return this.#mensaje
    }
}

export {Notificacion}