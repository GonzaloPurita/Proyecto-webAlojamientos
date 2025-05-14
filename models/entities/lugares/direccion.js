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
        esNumeroPositivo(altura) // ToDo, ver por que falla cuando llamo desde el postman a la ruta de alojamientos
        esString(calle)
        this.calle = calle
        this.altura = altura
        this.ciudad = ciudad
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
