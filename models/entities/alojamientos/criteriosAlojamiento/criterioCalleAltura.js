import { CriterioAlojamiento } from "./criterioAlojamiento";

export class CriterioCalleAltura extends CriterioAlojamiento {

    constructor(calle, altura) {
        this.calle = calle
        this.altura = Number(altura)
    }

    cumpleCriterio(alojamiento) { 
        return alojamiento.direccion.calle == calle && alojamiento.direccion.altura == altura
    }
}