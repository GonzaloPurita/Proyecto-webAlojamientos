import { esString, esDeLaClase, esNoNuloNiUndefined } from "../../../validadores/validadores.js"
import { Usuario } from "../usuario.js"
class Notificacion {
    #id
    #mensaje
    #usuario
    #fechaAlta
    #leida
    #fechaLeida
    
    constructor(id, mensaje, usuario, isRead) {
        esNoNuloNiUndefined(this.constructor.name, mensaje, usuario)
        esDeLaClase(Usuario, usuario)
        //esString(mensaje)
        this.#mensaje = mensaje
        this.#usuario = usuario
        this.#fechaAlta = new Date() //TODO: Las fechas se inicializan siempre como hoy?
        this.#leida = isRead
        this.#id = id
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