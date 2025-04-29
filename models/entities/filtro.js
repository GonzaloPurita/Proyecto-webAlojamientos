import { esDeLaClase, esNoNuloNiUndefined, esNumeroPositivo, esValorDelEnum } from "../../validadores/validadores"

export class Filtro {
    #ubicaciones
    #precioMin
    #precioMax
    #caracteristicas
    #cantHuespedesMax

    constructor(precioMin, precioMax, cantHuespedesMax) {
        esNoNuloNiUndefined(precioMin, precioMax, cantHuespedesMax)
        esNumeroPositivo(precioMin, precioMax, cantHuespedesMax)
        this.#precioMin = precioMin
        this.#precioMax = precioMax
        this.#cantHuespedesMax = cantHuespedesMax
        this.#ubicaciones = []
        this.#caracteristicas = []
    }

    agregarUbicacion(ubicacion) {
        esUnaUbicacion(ubicacion)
        this.#ubicaciones.push(ubicacion)
    }

    agregarCaracteristica(caracteristica) {
        esValorDelEnum(caracteristica, caracteristica)
        this.#caracteristicas.push(caracteristica)
    }

    agregarTodaUbicacion(ubicacionesBuscadas) {
        ubicacionesBuscadas.forEach(ubicacion => this.agregarUbicacion(ubicacion))
    }

    agregarTodaCaracteristica(caracteristicasBuscadas) {
        caracteristicasBuscadas.forEach(caracteristica => this.agregarCaracteristica(caracteristica))
    }
}