import { esDeLaClase, esNoNuloNiUndefined, esNumeroPositivo, esValorDelEnum } from "../../../validadores/validadores.js"
import { CriterioAlojamiento } from "./criteriosAlojamiento/criterioAlojamiento.js"

export class FiltroAlojamientos {
    #criteriosDeBusqueda

    constructor() {
        this.#criteriosDeBusqueda = []
    }

    aplicarCriterios(alojamientos) {
        if (this.#criteriosDeBusqueda.length == 0)
            return alojamientos

        const alojamientosfiltrados = alojamientos.filter(alojamiento => this.#criteriosDeBusqueda.every(criterio => criterio.cumpleCriterio(alojamiento)))
        return alojamientosfiltrados
    }

    agregarTodoCriterio(criterios) {
        criterios.forEach(criterio => this.agregarCriterio(criterio))
    }

    agregarCriterio(criterio) {
        esDeLaClase(CriterioAlojamiento, criterio)
        this.#criteriosDeBusqueda.push(criterio)
    }

}