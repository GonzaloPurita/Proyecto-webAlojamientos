export class CriterioLugares extends CriterioAlojamiento {
    #lugares
    
    constructor() {
        this.#lugares = []
    }

    agregarUbicacion(lugar) {
        esUnaUbicacion(lugar) // ToDo: por ahora siempre va a dar false porque la ubicacion es pasada con en String
        this.#lugares.push(lugar)
    }

    agregarTodaUbicacion(lugaresBuscados) {
        lugaresBuscados.forEach(lugar => this.agregarUbicacion(lugar))
    }

    cumpleCriterio(alojamiento) { // Queremos hacer que el criterio contemple a aquellos alojamientos que cumplen con al menos UNA ubicacion
        return this.#lugares.any(lugar => alojamiento.seSituaEn(lugar))
    }
}

/*
lalitud longitud
direccion numero
ciudad
pais
*/