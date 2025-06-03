import { CriterioAlojamiento } from "./criterioAlojamiento";

export class CriterioCalleAltura extends CriterioAlojamiento {
    #calle
    #altura

    constructor(calle, altura) {
        super()
        this.#calle = calle
        this.#altura = Number(altura)
    }

    cumpleCriterio(alojamiento) { 
        return alojamiento.direccion.estaEndireccion(this.#calle, this.#altura)
    }
}