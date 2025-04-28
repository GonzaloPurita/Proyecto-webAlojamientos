import { esDeLaClase, esNoNuloNiUndefined } from "../../../validadores/validadores"
import { Pais } from "./pais.js"
class Ciudad {
    #nombre
    #pais
    
    constructor (nombre, pais) {
        esNoNuloNiUndefined(this.constructor.name, nombre, pais)
        esString(nombre)
        esDeLaClase(Pais, pais)
        this.#nombre = nombre
        this.#pais = pais
    }
}

export {Ciudad}