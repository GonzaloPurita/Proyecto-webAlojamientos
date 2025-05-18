import { ConflictError } from "../../excepciones/conflictError.js";
import { EstadoReserva } from "../enums/estadoReserva.js"
import { GestionNotificacion } from "../enums/gestionNotificacion.js";
import { Notificacion } from "./notificacion.js"

class FactoryNotificacion {
    plantillaMensajes

    constructor(){
        this.plantillaMensajes = this.inicializarPlantillaMensajes();
    }

    crearNotificacionSegunReserva(reserva, motivo, motivoCambioEstado) {
        let receptor = this.calcularReceptor(reserva, motivoCambioEstado)
        let mensaje = this.crearMensajeCambioEstado(reserva, motivo, motivoCambioEstado)
        const notificacion = new Notificacion(mensaje, receptor)
        notificacion.fechaAlta = new Date()
        return notificacion
    }
    
    calcularReceptor(reserva, gestionNotificacion) {
        if(gestionNotificacion == GestionNotificacion.RECHAZADA){
            return reserva.huespedReservador
        }
        const receptor = reserva.estado == EstadoReserva.CONFIRMADA ? reserva.huespedReservador : reserva.alojamiento.anfitrion
        return receptor;
    }

    crearMensajeCambioEstado(reserva, motivo, gestionNotificacion) {
        const plantilla = this.plantillaMensajes.mensajeSegunGestion[gestionNotificacion];

        if (!this.plantillaMensajes.mensajeSegunGestion[gestionNotificacion]) {
            throw new ConflictError(`Estado de reserva desconocido: ${gestionNotificacion}`);
        }
        
        const variablesMensaje = this.crearVariablesMensajeEstadoReserva(reserva, motivo)
      
        return this.interpolarEnMensaje(plantilla, variablesMensaje);
    }

    inicializarPlantillaMensajes(){
        const mensajes = {
            mensajeSegunGestion: {
                [GestionNotificacion.PENDIENTE]: "¡{nombre} realizó una reserva para el {fecha} de {dias} días en {alojamiento}!",
                [GestionNotificacion.CONFIRMADA]: "¡Tu reserva para el {fecha} en {alojamiento} fue confirmada!",
                [GestionNotificacion.CANCELADA]: "¡{nombre} canceló la reserva del {fecha} en {alojamiento} debido a: {motivo}!",
                [GestionNotificacion.RECHAZADA]: "{nombre}, tu reserva para el {fecha} en {alojamiento} fue cancelada debido a: {motivo}"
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