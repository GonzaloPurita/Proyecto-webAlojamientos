import { CriterioAlojamiento } from "./criterioAlojamiento.js"
import { esValorDelEnum } from "../../../../validadores/validadores.js"
import { Caracteristica } from "../../enums/caracteristica.js"

export class CriterioCaracteristica extends CriterioAlojamiento {
    #caracteristica

    constructor(caracteristica) {
        super()
        esValorDelEnum(Caracteristica, caracteristica)
        this.#caracteristica = caracteristica
    }

    cumpleCriterio(alojamiento) { 
        return alojamiento.tenesCaracteristica(this.#caracteristica)
    }
}