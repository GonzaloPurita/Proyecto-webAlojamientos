import mongoose from 'mongoose';
import { Reserva } from '../entities/reservas/reserva.js';
import { RangoFechas } from '../entities/rangoFechas.js';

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
    // huespedId: {
    //     //type: mongoose.Schema.Types.ObjectId,
    //     //ref: 'Usuario',
    //     type: Number,
    //     required: true
    // },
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
        required: true
    },
}, {
    timestamps: true,
    collection: 'reservas'
});

reservaSchema.loadClass(Reserva);
export const ReservaModel = mongoose.model('Reserva', reservaSchema);