import { CriterioAlojamiento } from "./criterioAlojamiento";

export class CriterioCoordenadas extends CriterioAlojamiento {
    constructor(latitud, longitud) {
        this.latitud = parseFloat(latitud) // Se parsea ya que el req.query los da en string
        this.longitud = parseFloat(longitud) 
    }

    cumpleCriterio(alojamiento) {}

}