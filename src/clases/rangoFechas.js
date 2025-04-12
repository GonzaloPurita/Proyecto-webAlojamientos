import { estaEntre } from '../utils/funciones.js'
import '../utils/funciones.js'
class RangoFechas {
    #fechaInicio
    #fechaFin
    
    constructor(fechaInicio, fechaFin) {
        this.#fechaInicio = fechaInicio,
        this.#fechaFin = fechaFin
    }
    
    get fechaInicio() {
        return this.#fechaInicio
    }
    get fechaFin() {
        return this.#fechaFin
    }

    coincideCon(otrorangoFechas) {
        return !estaEntre(otrorangoFechas.fechaInicio, this.fechaInicio, this.fechaFin) &&
            !estaEntre(otrorangoFechas.fechaFin, this.fechaInicio, this.fechaFin)
    }

    cantDias() {
        const diferenciaMs = Math.abs(this.fechaInicio - this.fechaFin);
        const dias = Math.floor(diferenciaMs / (1000 * 60 * 60 * 24));
        return dias;
    }
}

export {RangoFechas}