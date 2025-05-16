import mongoose from 'mongoose';
import {EstadoReserva} from '../entities/enums/estadoReserva.js'
import { CambioEstadoReserva } from '../entities/reservas/cambioEstadoReserva.js';

const cambioEstadoReservaSchema = new mongoose.Schema({
    fecha: {
        type: Date,
        required: true,
    },
    estado: {
        type: String,
        required: true,
        enum: Object.values(EstadoReserva)
    },
    usuario: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Huesped',
        required: true
    },
    reserva: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Reserva',
        required: true
    },
    motivo: {
        type: String,
        required: false
    }
}, { _id: false }); // No hace falta _id para cada cambio


cambioEstadoReservaSchema.loadClass(CambioEstadoReserva);
export const CambioEstadoReservaModel = mongoose.model('CambioEstadoReserva', cambioEstadoReservaSchema); 
