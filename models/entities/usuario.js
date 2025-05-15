import { esMailValido, esNoNuloNiUndefined, esValorDelEnum, sonDeLaClase} from "../../validadores/validadores.js"
import { TipoDeUsuario } from "./enums/tipoDeUsuario.js"
class Usuario {
    nombre
    email
    tipo
    constructor (nombre, email) {
        esNoNuloNiUndefined(this.constructor.name, nombre, email)
        esMailValido(email)
        this.nombre = nombre
        this.email = email 
    }

}

export {Usuario}