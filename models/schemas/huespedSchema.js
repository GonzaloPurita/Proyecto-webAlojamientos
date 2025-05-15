import mongoose from 'mongoose';
import { Usuario } from '../entities/usuario.js';
const REGEX_EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/ 

const huespedSchema = new mongoose.Schema({
    nombre: {
        type: String,
        required: true,
        trim: true
    },
    email: {
        type: String,
        required: true,
        trim: true,
        match: REGEX_EMAIL
    },
    tipo: {
        type: String,
        required: true,
        trim: true
    }
}, {
    timestamps: true,
    collection: 'huespedes'
});

huespedSchema.loadClass(Usuario);
export const HuespedModel = mongoose.model('Huesped', huespedSchema);