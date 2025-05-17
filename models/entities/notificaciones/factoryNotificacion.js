import { ConflictError } from "../../excepciones/conflictError.js";
import { EstadoReserva } from "../enums/estadoReserva.js"
import { Notificacion } from "./notificacion.js"

class FactoryNotificacion {
    plantillaMensajes

    constructor(){
        this.plantillaMensajes = this.inicializarPlantillaMensajes();
    }

    crearNotificacionSegunReserva(reserva, motivo) {
        const receptor = this.calcularReceptor(reserva)
        let mensaje = this.crearMensajeSegunEstadoReserva(reserva, motivo)
        const notificacion = new Notificacion(mensaje, receptor)
        notificacion.fechaAlta = new Date()
        return notificacion
    }
    
    calcularReceptor(reserva) {
        const receptor = reserva.estado == EstadoReserva.CONFIRMADA ? reserva.huespedReservador : reserva.alojamiento.anfitrion
        return receptor;
    }

    crearMensajeSegunEstadoReserva(reserva, motivo) {
        const estado = reserva.estado;

        const plantilla = this.plantillaMensajes.reservasSegunEstado[estado];

        if (!this.plantillaMensajes.reservasSegunEstado[estado]) {
            throw new ConflictError(`Estado de reserva desconocido: ${estado}`);
        }
        
        const variablesMensaje = this.crearVariablesMensajeEstadoReserva(reserva, motivo)
      
        return this.interpolarEnMensaje(plantilla, variablesMensaje);
    }

    inicializarPlantillaMensajes(){
        const mensajes = {
            reservasSegunEstado: {
                [EstadoReserva.PENDIENTE]: "¡{nombre} realizó una reserva para el {fecha} de {dias} días en {alojamiento}!",
                [EstadoReserva.CONFIRMADA]: "¡Tu reserva para el {fecha} en {alojamiento} fue confirmada!",
                [EstadoReserva.CANCELADA]: "¡{nombre} canceló la reserva del {fecha} en {alojamiento} debido a: {motivo}!",
            }
        };
        return mensajes;
    }

    interpolarEnMensaje(plantillaMensaje, variables) {
        return plantillaMensaje.replace(/\{(\w+)\}/g, (_, key) => variables[key] ?? "");
    }

    crearVariablesMensajeEstadoReserva(reserva, motivo) {
        const variables = {
            nombre: reserva.nombreDeReservador(),
            fecha: reserva.fechaInicialEnArg(),
            dias: reserva.cantDiasEstadia(),
            alojamiento: reserva.nombreDeAlojamiento(),
            motivo: motivo == null || motivo == undefined ? "Sin motivo" : motivo
        };
        return variables;
    }
}

export {FactoryNotificacion}