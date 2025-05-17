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
        ref: 'Usuario',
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
}, {
    timestamps: true,
    collection: 'cambioEstadoReserva'
});


cambioEstadoReservaSchema.loadClass(CambioEstadoReserva);
export const CambioEstadoReservaModel = mongoose.model('CambioEstadoReserva', cambioEstadoReservaSchema); 
