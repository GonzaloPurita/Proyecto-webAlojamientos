import { esDeLaClase, esNoNuloNiUndefined, esNumero, esNumeroPositivo, esString, longitudValida } from "../../../validadores/validadores.js"
import { Ciudad } from "./ciudad.js"
class Direccion {
    #calle
    #altura
    #ciudad
    #latitud
    #longitud
    
    constructor(calle, altura, ciudad) {
        esNoNuloNiUndefined(this.constructor.name, calle, altura, ciudad)
        esDeLaClase(Ciudad, ciudad)
        esNumeroPositivo(altura)
        esString(calle)
        this.#calle = calle
        this.#altura = altura
        this.#ciudad = ciudad
    }

    set latitud(latitud) {
        esNumero(latitud)
        latitudValida(latitud)
        this.#latitud = latitud
    }

    set longitud(longitud) {
        esNumero(longitud)
        longitudValida(longitud)
        this.#longitud = longitud
    }
}

export {Direccion}
