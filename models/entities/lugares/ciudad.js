import { esDeLaClase, esNoNuloNiUndefined, esString } from "../../../validadores/validadores.js"
import { Pais } from "./pais.js"
class Ciudad {
    #nombre
    #pais

    constructor(nombre, pais) {
        esNoNuloNiUndefined(this.constructor.name, nombre, pais)
        esString(nombre)
        esDeLaClase(Pais, pais)
        this.#nombre = nombre
        this.#pais = pais
    }

    get nombre() { return this.#nombre }

    perteneceAPais(pais) {
        return this.#pais == pais
    }


}

export { Ciudad }