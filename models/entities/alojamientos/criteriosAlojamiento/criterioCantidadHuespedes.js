import { CriterioAlojamiento } from "./criterioAlojamiento.js"

export class CriterioCantidadHuespedes extends CriterioAlojamiento {
    #cantHuespedes

    constructor(cantHuespedes) {
        super()
        this.#cantHuespedes = parseInt(cantHuespedes) // Se parsea ya que el req.query los da en string
    }
    
    cumpleCriterio(alojamiento) { 
        return alojamiento.puedenAlojarse(this.#cantHuespedes)
    }
}
