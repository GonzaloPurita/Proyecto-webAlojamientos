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

    constructor(anfitrion, nombre, descripcion, precioPorNoche, moneda, horarioCheckIn, 
        horarioCheckOut, direccion, cantHuespedMax, caracteristicas, reservas, fotos) {
        this.#anfitrion = anfitrion
        this.#nombre = nombre
        this.#descripcion = descripcion
        this.#precioPorNoche = precioPorNoche
        this.#moneda = moneda
        this.#horarioCheckIn = horarioCheckIn
        this.#horarioCheckOut = horarioCheckOut
        this.#direccion = direccion
        this.#cantHuespedMax = cantHuespedMax
        this.#caracteristicas = caracteristicas
        this.#reservas = reservas
        this.#fotos = fotos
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

    #reservasEnPie() {
        return this.#reservas.filter( reserva => elEstadoEs(EstadoReserva.CANCELADA))
    }

    estasDisponibleEn(rangoConsultado) {
        return this.#reservasEnPie().every(reserva => !reserva.rangoFechas.coincideCon(rangoConsultado))
    }
    
    tuPrecioEstaDentroDe(valorMinimo, valorMaximo) {
        return estaEntreEstricto(this.#precioPorNoche, valorMinimo, valorMaximo)
    }

    tenesCaracteristica(caracteristica) {
        return this.#caracteristicas.includes(caracteristica)
    }

    puedenAlojarse(cantHuespedes) {
        return cantHuespedes <= this.#cantHuespedMax
    }

    agregarReserva(reserva) {
        this.#reservas.push(reserva)
    }

    #eliminarReservasCanceladas() {
        this.#reservas = this.#reservas.filter(reserva => !elEstadoEs(EstadoReserva.CANCELADA)) // TODO: Ver cada cuanto tiempo eliminar las reservas canceladas
    }
}

export {Alojamiento}