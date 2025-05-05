import { CriterioAlojamiento } from "./criterioAlojamiento";

export class CriterioCiudad extends CriterioAlojamiento {
    #ciudad
    
    constructor(ciudad) {
        super()
        this.#ciudad = ciudad
    }

    cumpleCriterio(alojamiento) {
        return alojamiento.direccion.perteneceACiudad(this.#ciudad)
    }
}