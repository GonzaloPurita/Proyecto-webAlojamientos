class Foto {
    #descripcion
    #path
    
    constructor (path) {
        if(!path)
            throw new Error("Faltan datos obligatorios de la foto")

        this.#path = path
    }
}

export {Foto}