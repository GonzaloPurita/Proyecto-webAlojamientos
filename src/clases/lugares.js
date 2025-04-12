class Direccion {
    #calle
    #altura
    #ciudad
    #latitud
    #longitud
    
    constructor(calle, altura, ciudad, latitud, longitud) {
        this.calle = calle
        this.altura = altura
        this.ciudad = ciudad
        this.latitud = latitud
        this.longitud = longitud
    }
}

class Ciudad {
    #nombre
    #pais
    
    constructor (nombre, pais) {
        this.#nombre = nombre
        this.#pais = pais
    }
}

class Pais {
    #nombre
    
    constructor(nombre) {
        this.#nombre = nombre
    }
}
export {Pais, Ciudad, Direccion}