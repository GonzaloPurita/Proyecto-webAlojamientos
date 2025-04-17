import { estaEntre } from '../utils/funciones.js'
import '../utils/funciones.js'

class RangoFechas {
    #fechaInicio
    #fechaFin
    
    constructor(fechaInicio, fechaFin) {
        if(!fechaInicio || !fechaFin)
            throw new Error("Faltan datos obligatorios del alojamiento")
        this.#fechaInicio = fechaInicio,
        this.#fechaFin = fechaFin
    }
    
    get fechaInicio() {
        return this.#fechaInicio
    }
    get fechaFin() {
        return this.#fechaFin
    }

    coincideCon(otroRangoFechas) {
        if(!(otroRangoFechas instanceof RangoFechas)) throw new Error("Rango de fechas inválido")
        return !estaEntre(otroRangoFechas.fechaInicio, this.fechaInicio, this.fechaFin) &&
            !estaEntre(otroRangoFechas.fechaFin, this.fechaInicio, this.fechaFin)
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

export {RangoFechas}