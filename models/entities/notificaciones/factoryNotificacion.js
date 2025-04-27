import { EstadoReserva } from "../enums/estadoReserva.js"
import { Notificacion } from "./notificacion.js"

class FactoryNotificacion {
    #plantillaMensajes

    constructor(){
        this.#plantillaMensajes = this.inicializarPlantillaMensajes();
    }

    static crearNotificacionSegunReserva(reserva) {
        const receptor = this.calcularReceptor(reserva)
        let mensaje = this.crearMensajeSegunEstadoReserva(reserva)
        const notificacion = new Notificacion(mensaje, receptor)
        return notificacion
    }
    
    calcularReceptor(reserva) {
        const receptor = reserva.estado == EstadoReserva.CONFIRMADA ? reserva.huespedReservador : reserva.alojamiento.anfitrion
        return receptor;
    }

    crearMensajeSegunEstadoReserva(reserva) {
        const estado = reserva.estado;

        const plantilla = this.#plantillaMensajes['reservasSegunEstado'][estado];
        if (!plantilla) throw new Error(`Estado de la reserva desconocido: ${estado}`);
        
        const variablesMensaje = this.crearVariablesMensajeEstadoReserva(reserva)
      
        return this.interpolarEnMensaje(plantilla, variablesMensaje);
    }

    crearMotivo(reserva) {
        const motivo = reserva.motivoDeCancelacion();
        return motivo;
    }

    inicializarPlantillaMensajes(){
        const mensajes = {
            reservasSegunEstado: {
                PENDIENTE: "¡{nombre} realizó una reserva para el {fecha} de {dias} días en {alojamiento}!",
                CONFIRMADA: "¡Tu reserva para el {fecha} en {alojamiento} fue confirmada!",
                CANCELADA: "¡{nombre} canceló la reserva del {fecha} en {alojamiento} debido a: {motivo}!",
            }
        };
        return mensajes;
    }

    interpolarEnMensaje(plantillaMensaje, variables) {
        return plantillaMensaje.replace(/\{(\w+)\}/g, (_, key) => variables[key] ?? "");
    }

    crearVariablesMensajeEstadoReserva(reserva) {
        const variables = {
            nombre: reserva.nombreDeReservador(),
            fecha: reserva.fechaInicialEnArg(),
            dias: reserva.cantDiasEstadia(),
            alojamiento: reserva.nombreDeAlojamiento(),
            motivo: this.crearMotivo(reserva) || "Sin motivo"
        };
        return variables;
    }
}

export {FactoryNotificacion}