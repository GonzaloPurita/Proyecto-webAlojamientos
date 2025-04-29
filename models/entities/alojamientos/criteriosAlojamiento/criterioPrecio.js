export class CriterioPrecio extends CriterioAlojamiento {
    #precioMin
    #precioMax

    constructor(precioMin, precioMax) {
        this.#precioMin = precioMin
        this.#precioMax = precioMax
    }

    cumpleCriterio(alojamiento) {
        return alojamiento.tuprecioDentroDe(this.#precioMin, this.#precioMax)
    }
}