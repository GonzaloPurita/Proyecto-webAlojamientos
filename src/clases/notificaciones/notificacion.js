class Notificacion {
    #mensaje
    #usuario
    #fechaAlta
    #leida
    #fechaLeida
    
    constructor(mensaje, usuario) {
        if(!mensaje || !usuario)
            throw new Error("Faltan datos obligatorios del alojamiento")
        
        this.#mensaje = mensaje
        this.#usuario = usuario
        this.#fechaAlta = new Date() //TODO: Las fechas se inicializan siempre como hoy?
        this.#leida = false
    }
    
    marcarComoLeida() {
        this.#leida = true
        this.#fechaLeida = new Date()
    }

    get mensaje() {
        return this.#mensaje
    }
}

export {Notificacion}