class Ciudad {
    #nombre
    #pais
    
    constructor (nombre, pais) {
        if ( !nombre || !pais )
            throw new Error("Faltan datos obligatorios de la ciudad")
        
        this.#nombre = nombre
        this.#pais = pais
    }
}

export {Ciudad}