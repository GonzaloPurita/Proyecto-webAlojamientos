export class CriterioCantidadHuespedes extends CriterioAlojamiento {
    #cantHuespedes

    constructor(cantHuespedes) {
        this.#cantHuespedes = cantHuespedes
    }
    
    cumpleCriterio(alojamiento) { 
        return alojamiento.puedenAlojarse(this.#cantHuespedes)
    }
}