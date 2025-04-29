import { CriterioAlojamiento } from "./criterioAlojamiento";

export class CriterioCaracteristica extends CriterioAlojamiento {
    
    constructor(caracteristica) {
        this.caracteristica = caracteristica
    }

    cumpleCriterio(alojamiento) { 
        return alojamiento.tenesCaracteristica(this.caracteristica)
    }
}