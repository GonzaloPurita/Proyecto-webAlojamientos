
class Pais {
    #nombre
    
    constructor(nombre) {
        if(!nombre)
            throw new Error("Faltan datos obligatorios del alojamiento")
        
        this.#nombre = nombre
    }
}
export {Pais}