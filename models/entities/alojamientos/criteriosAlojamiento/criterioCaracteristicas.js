
export class CriterioCaracteristicas extends CriterioAlojamiento {
    #caracteristicas
    constructor() {
        this.#caracteristicas = []
    }

    cumpleCriterio(alojamiento) { 
        return alojamiento.every(alojamiento => alojamiento.tenesTodaCaracteristica(this.#caracteristicas))
    }

    agregarCaracteristica(caracteristica) {
        esValorDelEnum(Caracteristica, caracteristica)
        this.#caracteristicas.push(caracteristica)
    }

    agregarTodaCaracteristica(caracteristicasBuscadas) {
        caracteristicasBuscadas.forEach(caracteristica => this.agregarCaracteristica(caracteristica))
    }
}