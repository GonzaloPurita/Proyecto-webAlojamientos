class Foto {
    #descripcion
    #path
    
    constructor (path) {
        if(!path)
            throw new Error("PATH de la foto inválido") //TODO: Correccion - Errores que acepten campos 

        this.#path = path
    }
}

export {Foto}