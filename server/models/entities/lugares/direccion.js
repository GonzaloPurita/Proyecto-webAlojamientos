import { esDeLaClase, esNoNuloNiUndefined, esNumeroPositivo, esString, longitudValida, latitudValida } from "../../../validadores/validadores.js"
import { Ciudad } from "./ciudad.js"
class Direccion {
    calle
    altura
    ciudad
    latitud
    longitud

    constructor(calle, altura, ciudad) {
        esNoNuloNiUndefined(this.constructor.name, calle, altura, ciudad)
        esDeLaClase(Ciudad, ciudad)
        esString(calle)
        this.calle = calle
        this.altura = altura
        this.ciudad = ciudad
    }

    set latitud(unaLatitud) {
        this.latitud = unaLatitud
    }

    set longitud(unaLongitud) {
        this.longitud = unaLongitud
    }

    estaEnDireccion(unaCalle, unaAltura) {
        return this.calle == unaCalle && this.altura == unaAltura
    }

    estaEnCoordenadas(unaLatitud, unaLongitud) {
        return this.latitud == unaLatitud && this.longitud == unaLongitud
    }

    perteneceACiudad(unaCiudad) {
        return this.ciudad == unaCiudad
    }

    perteneceAPais(pais) {
        return this.ciudad.perteneceAPais(pais)
    }

}

export { Direccion }
