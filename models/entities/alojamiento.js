class Alojamiento {
    #anfitrion
    #nombre
    #descripcion
    #precioPorNoche
    #moneda
    #horarioCheckIn
    #horarioCheckOut
    #direccion
    #cantHuespedMax
    #caracteristicas
    #reservas
    #fotos

    constructor(anfitrion, nombre, precioPorNoche, moneda, direccion, cantHuespedMax, caracteristica) { //TODO: Correccion - Limpiar constructor - Validador enum
        if(!anfitrion || !nombre || !precioPorNoche || !moneda || !direccion || !cantHuespedMax || !caracteristica) //TODO: Correccion - Validacion
            throw new Error("Faltan datos obligatorios del alojamiento")
        
        this.#anfitrion = anfitrion
        this.#nombre = nombre
        this.#precioPorNoche = precioPorNoche
        this.#moneda = moneda
        this.#direccion = direccion
        this.#cantHuespedMax = cantHuespedMax
        this.#caracteristicas = [] // TODO: Es una coleccion
        this.#reservas = []
        this.#fotos = []
    }

    get nombre() {
        return this.#nombre
    }

    get anfitrion() {
        return this.#anfitrion
    }

    get reservas() {
        return this.#reservas
    }

    get precioPorNoche() {return this.#precioPorNoche}

    agregarReserva(reserva) {
        if(!(reserva instanceof Reserva))
            throw new Error("Instancia de reserva invalida")
        this.#reservas.push(reserva)
    }

    agregarCaracteristica(caracteristica) {
        if(!(typeof caracteristica !== 'string' )) throw new Error ("Caracteristica inválida") //TODO: && Validar ENUM caracteristica
        this.#caracteristicas.push(caracteristica)
    } 

    agregarFoto(foto) {
        if(!(foto instanceof Foto))
            throw new Error("Instancia de Foto inválida")
        this.#fotos.push(foto)
    }

    #reservasEnPie() {
        return this.#reservas.filter(reserva => !reserva.elEstadoEs(EstadoReserva.CANCELADA))
    }

    estasDisponibleEn(rangoConsultado) {
        if(!(rangoConsultado instanceof RangoFechas))
            throw new Error("Instancia de rango a consultar inválida")
        return this.#reservasEnPie().every(reserva => !reserva.rangoFechas.coincideCon(rangoConsultado))
    }
    
    tuPrecioEstaDentroDe(valorMinimo, valorMaximo) {
        if(typeof valorMinimo !== 'number' || typeof valorMaximo !== 'number') throw new Error ("Valores inválidos")
        return estaEntreEstricto(this.#precioPorNoche, valorMinimo, valorMaximo)
    }

    tenesCaracteristica(caracteristica) {
        if(!(typeof caracteristica !== 'string' )) throw new Error ("Caracteristica inválida")
        return this.#caracteristicas.includes(caracteristica)
    }

    puedenAlojarse(cantHuespedes) {
        if(typeof cantHuespedes !== 'number') throw new Error ("Valor inválidos")
        return cantHuespedes <= this.#cantHuespedMax
    }

    // #eliminarReservasCanceladas() {
    //     this.#reservas = this.#reservas.filter(reserva => !elEstadoEs(EstadoReserva.CANCELADA)) // TODO: Ver cada cuanto tiempo eliminar las reservas canceladas
    // } // YAGNI 

    nombreAnfitrion() {
        return this.#anfitrion.nombre
    }
}

export {Alojamiento}