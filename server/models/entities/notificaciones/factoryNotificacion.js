import { ConflictError } from "../../Excepciones/conflictError.js";
import { EstadoReserva } from "../enums/estadoReserva.js"
import { Reserva } from "../reservas/reserva.js";
import { Notificacion } from "./notificacion.js"

class FactoryNotificacion {
    plantillaMensajes

    constructor(){
        this.plantillaMensajes = this.inicializarPlantillaMensajes();
    }

    crearNotificacionSegunReserva(reserva, motivo) {
        let receptor = this.calcularReceptor(reserva)
        let mensaje = this.crearMensajeCambioEstado(reserva, motivo)
        const notificacion = new Notificacion(mensaje, receptor)
        notificacion.fechaAlta = new Date()
        return notificacion
    }

    crearNotificacionParaHuesped(reserva){
            let receptor = reserva.huespedReservador
            let plantilla = this.plantillaMensajes.mensajeParaHuesped
            const variables = {
                    nombre: reserva.nombreDeReservador(),
                    fecha: reserva.fechaInicialEnArg(),
                    dias: reserva.cantDiasEstadia(),
                    alojamiento: reserva.nombreDeAlojamiento()
            }            
            const mensaje = this.interpolarEnMensaje(plantilla,variables)
            const notificacion = new Notificacion(mensaje,receptor)
            notificacion.fechaAlta = new Date()
            return notificacion
    }
    
    
    calcularReceptor(reserva) {
        if(reserva.estado == EstadoReserva.RECHAZADA){
            return reserva.huespedReservador
        }
        const receptor = reserva.estado == EstadoReserva.CONFIRMADA ? reserva.huespedReservador : reserva.alojamiento.anfitrion
        return receptor;
    }

    crearMensajeCambioEstado(reserva, motivo) {
        const plantilla = this.plantillaMensajes.mensajeSegunEstado[reserva.estado];

        if (!this.plantillaMensajes.mensajeSegunEstado[reserva.estado]) {
            throw new ConflictError(`Estado de reserva desconocido: ${reserva.estado}`);
        }
        
        const variablesMensaje = this.crearVariablesMensajeEstadoReserva(reserva, motivo)
      
        return this.interpolarEnMensaje(plantilla, variablesMensaje);
    }

    inicializarPlantillaMensajes(){
        const mensajes = {
            mensajeSegunEstado: {
                [EstadoReserva.PENDIENTE]: "¡{nombre} realizó una reserva para el {fecha} de {dias} días en {alojamiento}!",
                [EstadoReserva.CONFIRMADA]: "¡Tu reserva para el {fecha} en {alojamiento} fue confirmada!",
                [EstadoReserva.CANCELADA]: "¡{nombre} canceló la reserva del {fecha} en {alojamiento} debido a: {motivo}!",
                [EstadoReserva.RECHAZADA]: "{nombre}, tu reserva para el {fecha} en {alojamiento} fue rechazada debido a: {motivo}"
            },
            mensajeParaHuesped: "Tu reserva para el {fecha} en {alojamiento} se encuentra en estado pendiente. El anfitrion ya ha sido notificado"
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