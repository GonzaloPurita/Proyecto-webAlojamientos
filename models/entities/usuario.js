import { esMailValido, esNoNuloNiUndefined, esValorDelEnum } from "../../validadores/validadores.js"
import { TipoDeUsuario } from "./enums/tipoDeUsuario.js"
class Usuario {
    #id
    #nombre
    #email
    #tipo
    
    constructor (nombre, email, tipo) {
        esNoNuloNiUndefined(this.constructor.name, nombre, email, tipo)
        //esMailValido(email)
        esValorDelEnum(TipoDeUsuario, tipo)
        this.#nombre = nombre
        this.#email = email // TODO: Correccion - Validar email - VALIDADORES - Validación en profunidad: desconfiar del front
        this.#tipo = tipo
    }

    set id(id) {
        esNoNuloNiUndefined(this.constructor.name, id)
        this.#id = id
    }

    get id() {
        return this.#id
    }
    
    get nombre() {return this.#nombre}
}

export {Usuario}