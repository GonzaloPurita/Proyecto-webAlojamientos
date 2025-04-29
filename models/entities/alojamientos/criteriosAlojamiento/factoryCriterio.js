
export class FactoryCriterios {
    static crearCriterios(parametros) {
        const criterios = []

        if (parametros.ubicaciones.length > 0)
            criterios.push(new CriterioUbicaciones().agregarTodaUbicacion(parametros.ubicaciones))

        if (parametros.precioMin && parametros.precioMax)
            criterios.push(new CriterioPrecio(parametros.precioMin, parametros.precioMax))

        if (parametros.cantHuespedes)
            criterios.push(new CriterioCantidadHuespedes(parametros.cantHuespedes))

        if (parametros.caracteristicasBuscadas.length > 0)
            criterios.push(new CriterioCaracteristicas().agregarTodaCaracteristica(parametros.caracteristicasBuscadas))
        
        if (parametros.latitud && parametros.longitud) 
            criterios.push(new CriterioCoordenadas(parametros.latitud, parametros.longitud))
        
        return criterios
    }
}