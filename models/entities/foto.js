import { esNoNuloNiUndefined, esPathValido } from "../../validadores/validadores.js"

class Foto {
    #descripcion
    #path
    
    constructor (path) {
        esNoNuloNiUndefined(this.constructor.name, path)
        esPathValido(this.constructor.name, path)
        this.#path = path
    }
}

export {Foto}