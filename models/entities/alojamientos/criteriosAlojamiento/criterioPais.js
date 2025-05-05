import { CriterioAlojamiento } from "./criterioAlojamiento";

export class CriterioPais extends CriterioAlojamiento {
    #pais

    constructor(pais) {
        super()
        this.#pais = pais
    }

    cumpleCriterio(alojamiento) {
        alojamiento.direccion.estaEnPais(this.#pais)
    }
}