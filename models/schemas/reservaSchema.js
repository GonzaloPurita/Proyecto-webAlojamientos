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
        required: true,
        validate: {
            validator: function(value) {  // value == fechaFin
                return value > this.fechaInicio;
            },
            message: 'La fecha de fin debe ser posterior a la fecha de inicio.'
        }
    }
});

rangoFechasSchema.loadClass(RangoFechas);

const reservaSchema = new mongoose.Schema({
    huespedReservador: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Usuario',
        required: true
    },
    alojamiento: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Alojamiento'
    },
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
        required: true,
        enum: ['pendiente', 'confirmada', 'cancelada']
    },
    precioPorNoche: {
        type: Number,
        required: true,
        min: 0
    },
    fechaAlta: {
        type: Date,
        required: true,
        validate: {
            validator: function(value) {
                return value <= new Date();
            },
            message: 'La fecha de alta no puede ser futura.'
        }
    }
}, {
    timestamps: true,
    collection: 'reservas'
});

reservaSchema.loadClass(Reserva); // Matchea con clase Reserva
/* Devuelve un una instancia de la clase de Mongoose Document, que incluye los métodos de reserva, 
   no es una instancia de reserva per se */

// Se crea un modelo reserva que respete reservaSchema, representa una coleccion en la BD
export const ReservaModel = mongoose.model('Reserva', reservaSchema);  