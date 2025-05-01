import { esMailValido, esNoNuloNiUndefined, esValorDelEnum, sonDeLaClase} from "../../validadores/validadores.js"
import { TipoDeUsuario } from "./enums/tipoDeUsuario.js"
class Usuario {
    #nombre
    #email
    #tipo
    
    constructor (nombre, email, tipo) {
        esNoNuloNiUndefined(this.constructor.name, nombre, email, tipo)
        esMailValido(email)
        esValorDelEnum(TipoDeUsuario, tipo)
        this.#nombre = nombre
        this.#email = email // TODO: Correccion - Validar email - VALIDADORES - Validación en profunidad: desconfiar del front
        this.#tipo = tipo
    }
    
    get nombre() {return this.#nombre}
}

export {Usuario}