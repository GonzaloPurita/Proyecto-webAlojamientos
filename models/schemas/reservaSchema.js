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
<<<<<<< HEAD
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
    }
=======
        required: true
    },
>>>>>>> 52e0b74acd836931171448236d8704a205e2120c
}, {
    timestamps: true,
    collection: 'reservas'
});

<<<<<<< HEAD
reservaSchema.loadClass(Reserva); // Matchea con clase Reserva
/* Devuelve un una instancia de la clase de Mongoose Document, que incluye los métodos de reserva, 
   no es una instancia de reserva per se */

// Se crea un modelo reserva que respete reservaSchema, representa una coleccion en la BD
export const ReservaModel = mongoose.model('Reserva', reservaSchema);  
=======
reservaSchema.loadClass(Reserva);
export const ReservaModel = mongoose.model('Reserva', reservaSchema);
>>>>>>> 52e0b74acd836931171448236d8704a205e2120c
