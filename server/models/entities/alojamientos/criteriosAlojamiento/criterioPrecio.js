import { parse } from "dotenv"
import { CriterioAlojamiento } from "./criterioAlojamiento.js"

export class CriterioPrecio extends CriterioAlojamiento {
    #precioMin
    #precioMax

    constructor(precioMin, precioMax) {
        super()
        this.#precioMin = Number(precioMin) // Se parsea ya que el req.query los da en string
        this.#precioMax = Number(precioMax)
    }

    cumpleCriterio(alojamiento) { // HAY PROBLEMITAS CUANDO SE LEE DESDE LA QUERY, NO SÉ POR QUE NO LOS DETECTA COMO NUMBER NI AUN HACIENDO PARSEFLOAT O PARSEINT
        return alojamiento.tuPrecioEstaDentroDe(this.#precioMin, this.#precioMax)
    }
}