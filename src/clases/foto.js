class Foto {
    #descripcion
    #path
    
    constructor (descripcion, path) {
        this.#descripcion = descripcion
        this.#path = path
        return this.#path
    }
}

export {Foto}