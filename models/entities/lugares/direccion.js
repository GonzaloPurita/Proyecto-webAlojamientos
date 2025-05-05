import { esDeLaClase, esNoNuloNiUndefined, esNumeroPositivo, esString, longitudValida, latitudValida } from "../../../validadores/validadores.js"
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
        esNumeroPositivo(altura) // ToDo, ver por que falla cuando llamo desde el postman a la ruta de alojamientos
        esString(calle)
        this.#calle = calle
        this.#altura = altura
        this.#ciudad = ciudad
    }

    set latitud(latitud) {
        latitudValida(latitud)
        this.#latitud = latitud
    }

    set longitud(longitud) {
        longitudValida(longitud)
        this.#longitud = longitud
    }

    get calle() { return this.#calle }

    get altura() { return this.#altura }

    get latitud() { return this.#latitud }

    get longitud() { return this.#longitud }

    estaEnDireccion(unaCalle, unaAltura) {
        return this.#calle == unaCalle && this.altura == unaAltura
    }

    estaEnCoordenadas(unaLatitud, unaLongitud) {
        return this.#latitud == unaLatitud && this.#longitud == unaLongitud
    }

    perteneceACiudad(unaCiudad) {
        return this.#ciudad == unaCiudad
    }

    perteneceAPais(pais) {
        return this.#ciudad.perteneceAPais(pais)
    }

}

export { Direccion }
