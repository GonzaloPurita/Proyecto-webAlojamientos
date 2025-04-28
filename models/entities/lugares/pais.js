import { esNoNuloNiUndefined } from "../../../validadores/validadores"

class Pais {
    #nombre
    
    constructor(nombre) {
        esNoNuloNiUndefined(this.constructor.name, nombre)
        esString(nombre)
        this.#nombre = nombre
    }
}
export {Pais}