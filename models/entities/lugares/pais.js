import { esNoNuloNiUndefined, esString } from "../../../validadores/validadores.js"

class Pais {
    #nombre
    
    constructor(nombre) {
        esNoNuloNiUndefined(this.constructor.name, nombre)
        esString(nombre)
        this.#nombre = nombre
    }
}
export {Pais}