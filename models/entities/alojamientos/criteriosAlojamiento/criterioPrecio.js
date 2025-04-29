import { parse } from "dotenv"

export class CriterioPrecio extends CriterioAlojamiento {
    #precioMin
    #precioMax

    constructor(precioMin, precioMax) {
        this.#precioMin = parseFloat(precioMin) // Se parsea ya que el req.query los da en string
        this.#precioMax = parseFloat(precioMax)
    }

    cumpleCriterio(alojamiento) {
        return alojamiento.tuprecioDentroDe(this.#precioMin, this.#precioMax)
    }
}