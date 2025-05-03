import { CriterioPrecio } from "./criterioPrecio.js"
import { CriterioCantidadHuespedes } from "./criterioCantidadHuespedes.js"
import { CriterioCaracteristica } from "./criterioCaracteristica.js"

export class FactoryCriterios {
    static crearCriterios(parametros) {
        const criterios = []
        if(parametros.ciudad)
            criterios.push(new CriterioCiudad(parametros.ciudad))

        if(parametros.pais)
            criterios.push(new CriterioPais(parametros.pais))

        if(parametros.calle && parametros.altura)
            criterios.push(new CriterioCalleAltura(parametros.calle, parametros.altura))

        if (parametros.precioMin && parametros.precioMax)
            criterios.push(new CriterioPrecio(parametros.precioMin, parametros.precioMax))

        if (parametros.cantHuespedes)
            criterios.push(new CriterioCantidadHuespedes(parametros.cantHuespedes))

        if (parametros.caracteristica)
            criterios.push(new CriterioCaracteristica(parametros.caracteristica))
        
        if (parametros.latitud && parametros.longitud) 
            criterios.push(new CriterioCoordenadas(parametros.latitud, parametros.longitud))
        
        return criterios
    }
}