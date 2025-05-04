import { esMailValido, esNoNuloNiUndefined, esValorDelEnum } from "../../validadores/validadores.js"
import { TipodeUsuario } from "./enums/tipoDeUsuario.js"
class Usuario {
    #nombre
    #email
    #tipo
    #id
    
    constructor (nombre, email, tipo,id) {
        esNoNuloNiUndefined(this.constructor.name, nombre, email, tipo)
        //esMailValido(email)
        this.#email = email
        //esValorDelEnum(TipoDeUsuario, tipo)
        this.#tipo = tipo
        this.#nombre = nombre
        this.#email = email // TODO: Correccion - Validar email - VALIDADORES - Validación en profunidad: desconfiar del front
        this.#tipo = tipo
        this.#id = id
    }
    
    get nombre() {return this.#nombre}
}

export {Usuario}