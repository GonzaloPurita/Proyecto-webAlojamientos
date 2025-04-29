export class CriterioCantidadHuespedes extends CriterioAlojamiento {
    #cantHuespedes

    constructor(cantHuespedes) {
        this.#cantHuespedes = parseInt(cantHuespedes) // Se parsea ya que el req.query los da en string
    }
    
    cumpleCriterio(alojamiento) { 
        return alojamiento.puedenAlojarse(this.#cantHuespedes)
    }
}