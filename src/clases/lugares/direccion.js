class Direccion {
    #calle
    #altura
    #ciudad
    #latitud
    #longitud
    
    constructor(calle, altura, ciudad, latitud, longitud) {
        if(!calle || !altura || !ciudad || !latitud || !longitud)
            throw new Error("Faltan datos obligatorios del alojamiento")
        
        this.calle = calle
        this.altura = altura
        this.ciudad = ciudad
        this.latitud = latitud
        this.longitud = longitud
    }
}

export {Direccion}
