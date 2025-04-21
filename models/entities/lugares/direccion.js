class Direccion {
    #calle
    #altura
    #ciudad
    #latitud
    #longitud
    
    constructor(calle, altura, ciudad) {
        if(!calle || !altura || !ciudad || !latitud || !longitud)
            throw new Error("Faltan datos obligatorios del alojamiento") // TODO: Correccion - Poco claro / Errores personalizados / Viaje de campos faltantes
        
        this.calle = calle
        this.altura = altura
        this.ciudad = ciudad
    }

    set latitud(latitud) {
        this.#latitud = latitud
    }

    set longitud(longitud) {
        this.#longitud = longitud
    }
}

export {Direccion}
