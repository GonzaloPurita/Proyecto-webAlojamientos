import { CambioEstadoReserva } from "./reservas/cambioEstadoReserva.js"
import { TipodeUsuario} from "../utils/enums.js"
import { EstadoReserva} from "../utils/enums.js"
import { Reserva} from "./reservas/reserva.js"


class Usuario {
    #nombre
    #email
    #tipo
    #notificacionesPendientes
    #reservas
    
    constructor (nombre, email, tipo) {
        this.#nombre = nombre
        this.#email = email
        this.#tipo = tipo
        this.#notificacionesPendientes = []
        this.#reservas = []
    }
    
    get nombre() {
        return this.#nombre
    }

    get tipo() {
        return this.#tipo
    }

    get reservas() {
        return this.#reservas
    }

    get notificacionesPendientes() {
        return this.#notificacionesPendientes
    }

    recibirNotificacion(notificacion) {
        this.#notificacionesPendientes.push(notificacion)
    }
    
    leerNotificaciones() {
        this.#notificacionesPendientes.forEach(notificacion => notificacion.marcarComoLeida())
        this.#notificacionesPendientes = []
    }

    #verificarEstado(tipoUsuario){
        if(this.#tipo != tipoUsuario) throw new Error(`Solo los ${tipoUsuario} pueden realizar esta operacion`)
    }

    // Huesped
    realizarReserva(alojamiento, rangoFechas, cantHuespedes) {
        this.#verificarEstado(TipodeUsuario.HUESPED)
        if(!alojamiento.estasDisponibleEn(rangoFechas)) throw new Error('El alojamiento no está disponible en esas fechas')
        else if(!alojamiento.puedenAlojarse(cantHuespedes)) throw new Error('La cantidad de huespedes excede la disponible')
        else this.#altaDeReserva(alojamiento, rangoFechas, cantHuespedes)
    }

    #altaDeReserva(alojamiento, rangoFechas, cantHuespedes) {
        const fechaDeAlta = new Date()
        const reserva = new Reserva(
            fechaDeAlta,
            this,
            cantHuespedes,
            alojamiento, 
            rangoFechas,
            alojamiento.precioPorNoche
        )

        reserva.actualizarEstado(EstadoReserva.PENDIENTE, null)
        reserva.notificarCambioEstado(null)
        
        this.#reservas.push(reserva)
        alojamiento.agregarReserva(reserva)
    }

    cancelarReserva(reserva, motivo) {
        this.#verificarEstado(TipodeUsuario.HUESPED)

        const cambioEstadoReserva = new CambioEstadoReserva(EstadoReserva.CANCELADA, reserva, this)
        cambioEstadoReserva.motivo = motivo

        cambioEstadoReserva.cambiarEstadoReserva()        
    }
    
    #eliminarReservasCanceladas() {
        this.#reservas = this.#reservas.filter(reserva => !elEstadoEs(EstadoReserva.CANCELADA)) // TODO: Ver cada cuanto tiempo eliminar las reservas canceladas
    }

    // Anfitrion 
    aceptarReserva(reserva) {
        this.#verificarEstado(TipodeUsuario.ANFITRION)
        const cambioEstadoReserva = new CambioEstadoReserva(EstadoReserva.CONFIRMADA, reserva, this)
        cambioEstadoReserva.cambiarEstadoReserva()        
    }
}

export {Usuario}