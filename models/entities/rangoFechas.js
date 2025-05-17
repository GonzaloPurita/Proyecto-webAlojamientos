import { esDeLaClase, esNoNuloNiUndefined, sonDeLaClase} from '../../validadores/validadores.js'
import { estaEntre, estaEntreEstricto } from '../utils/funciones.js'
import '../utils/funciones.js'

class RangoFechas {
    fechaInicio
    fechaFin
    
    constructor(fechaInicio, fechaFin) {
        esNoNuloNiUndefined(this.constructor.name, fechaInicio, fechaFin)
        this.fechaInicio = fechaInicio
        this.fechaFin = fechaFin
    }
/*
valen 5cd:
 5-3
 6-3
alojamiento: c5
reserva: 4c0

gonza: 1ba7
alojamiento: ec5
5-3
6-3
reserva: 4df

    */
    coincideCon(otroRangoFechas) {
        console.log("----------------------")
        console.log("fechaInicio Alojamiento: " + this.fechaInicio)
        console.log("fechaFin Alojamiento: " + this.fechaFin)
        console.log("\n")
        console.log("fechaInicio Consultada: " + otroRangoFechas.fechaInicio)
        console.log("fechaFin Consultada: " + otroRangoFechas.fechaFin)
        console.log("----------------------")
        console.log("Se pisa la fechaInicio con la fin " + this.fechaInicio <= otroRangoFechas.fechaFin)
        console.log("Se pisa la fechaFin con la inicio " + otroRangoFechas.fechaInicio <= this.fechaFin)
        console.log("----------------------")
        return this.fechaInicio <= otroRangoFechas.fechaFin && otroRangoFechas.fechaInicio <= this.fechaFin
    }
    
    cantDias() {
        const diferenciaEnMs = Math.abs(this.fechaInicio - this.fechaFin) // Aca restamos fecha con fecha y devuelve el lapso de tiempo en milisegundos (chiche de Date)
        const dias = Math.floor(diferenciaEnMs / (1000 * 60 * 60 * 24)) // Devuelve los dias pasando la diferencia anterior a unidad de dias
        return dias
    }

    fechaInicialArg() {
        return this.fechaInicio.toLocaleDateString('es-AR')
    }


}

export { RangoFechas }