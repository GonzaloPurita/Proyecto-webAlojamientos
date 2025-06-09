import { esNoNuloNiUndefined, esPathValido } from "../../validadores/validadores.js"

class Foto {
    descripcion
    path
    
    constructor (descripcion, path) {
        esNoNuloNiUndefined(this.constructor.name, path, descripcion)
        //esPathValido(this.constructor.name, path)
        this.descripcion = descripcion
        this.path = path
    }
}

export {Foto}