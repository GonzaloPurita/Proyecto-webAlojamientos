export class CriterioUbicaciones extends CriterioAlojamiento {
    #ubicaciones
    
    constructor() {
        this.#ubicaciones = []
    }

    agregarUbicacion(ubicacion) {
        esUnaUbicacion(ubicacion)
        this.#ubicaciones.push(ubicacion)
    }

    agregarTodaUbicacion(ubicacionesBuscadas) {
        ubicacionesBuscadas.forEach(ubicacion => this.agregarUbicacion(ubicacion))
    }

    cumpleCriterio(alojamiento) { // Queremos hacer que el criterio contemple a aquellos alojamientos que cumplen con al menos UNA ubicacion
        // return this.#ubicaciones.any(ubicacion => )
        // return this.#ubicaciones.any(ubicacion => ubicacion.contiene(alojamiento.direccion))
    }
}

/*
lalitud longitud
direccion numero
ciudad
pais
*/