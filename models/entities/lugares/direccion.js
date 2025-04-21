class Direccion {
    #calle
    #altura
    #ciudad
    #latitud
    #longitud
    
    constructor(calle, altura, ciudad, latitud, longitud) { // TODO: Correccion - Solo lo minimo e indispensable
        if(!calle || !altura || !ciudad || !latitud || !longitud)
            throw new Error("Faltan datos obligatorios del alojamiento") // TODO: Correccion - Poco claro / Errores personalizados / Viaje de campos faltantes
        
        this.calle = calle
        this.altura = altura
        this.ciudad = ciudad
        this.latitud = latitud
        this.longitud = longitud
    }
}

export {Direccion}
