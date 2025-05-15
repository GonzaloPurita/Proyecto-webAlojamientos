import mongoose from 'mongoose';
import { Reserva } from '../entities/reservas/reserva.js';
import { RangoFechas } from '../entities/rangoFechas.js';
import { EstadoReserva } from '../entities/enums/estadoReserva.js';

const rangoFechasSchema = new mongoose.Schema({
    fechaInicio: {
        type: Date,
        required: true
    },
    fechaFin: {
        type: Date,
        required: true
    }
});

rangoFechasSchema.loadClass(RangoFechas);

const reservaSchema = new mongoose.Schema({
    huespedReservador: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Huesped',
        required: true
    },
    // alojamientoId: {
    //     //type: mongoose.Schema.Types.ObjectId,
    //     //ref: 'Alojamiento',
    //     type: Number,
    //     required: true
    // },
    rangoFechas: {
        type: rangoFechasSchema,
        required: true
    },
    cantHuespedes: {
        type: Number,
        required: true,
        min: 1
    },
    estado: {
        type: String,
        trim: true,
        required: true
    },
    precioPorNoche: {
        type: Number,
        required: true
    },
    fechaAlta: {
        type: Date,
        required: true,
    },
}, {
    timestamps: true,
    collection: 'reservas'
});

reservaSchema.loadClass(Reserva);
export const ReservaModel = mongoose.model('Reserva', reservaSchema);