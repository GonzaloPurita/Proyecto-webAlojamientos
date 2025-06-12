import { CriterioAlojamiento } from "./criterioAlojamiento";

export class CriterioCoordenadas extends CriterioAlojamiento {
    #latitud
    #longitud

    constructor(latitud, longitud) {
        super()
        this.#latitud = parseFloat(latitud) // Se parsea ya que el req.query los da en string
        this.#longitud = parseFloat(longitud)
    }

    cumpleCriterio(alojamiento) {
        return alojamiento.direccion.estaEnCoordenadas(this.#latitud, this.#longitud)
    }

}