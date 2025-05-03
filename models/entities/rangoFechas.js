import { esDeLaClase, esNoNuloNiUndefined, sonDeLaClase } from '../../validadores/validadores.js'
import { estaEntre, estaEntreEstricto } from '../utils/funciones.js'
import '../utils/funciones.js'

class RangoFechas {
    #fechaInicio
    #fechaFin
    
    constructor(fechaInicio, fechaFin) {
        esNoNuloNiUndefined(this.constructor.name, fechaInicio, fechaFin)
        esDeLaClase(Date, fechaInicio)
        esDeLaClase(Date, fechaFin)
        sonDeLaClase([fechaInicio, fechaFin], [Date, Date])
        this.#fechaInicio = fechaInicio
        this.#fechaFin = fechaFin
    }
    
    get fechaInicio() {
        return this.#fechaInicio
    }
    get fechaFin() {
        return this.#fechaFin
    }

    coincideCon(otroRangoFechas) {
        esDeLaClase(RangoFechas, otroRangoFechas)
        return this.fechaInicio <= otroRangoFechas.fechaFin && otroRangoFechas.fechaInicio <= this.fechaFin
    }
    
    cantDias() {
        const diferenciaEnMs = Math.abs(this.fechaInicio - this.fechaFin) // Aca restamos fecha con fecha y devuelve el lapso de tiempo en milisegundos (chiche de Date)
        const dias = Math.floor(diferenciaEnMs / (1000 * 60 * 60 * 24)) // Devuelve los dias pasando la diferencia anterior a unidad de dias
        return dias
    }

    fechaInicialArg() {
        return this.#fechaInicio.toLocaleDateString('es-AR')
    }


}

export { RangoFechas }