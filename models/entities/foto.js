class Foto {
    #descripcion
    #path
    
    constructor (path) {
        if(!path)
            throw new Error("Faltan datos obligatorios de la foto") //TODO: Correccion - Errores que acepten campos 

        this.#path = path
    }
}

export {Foto}