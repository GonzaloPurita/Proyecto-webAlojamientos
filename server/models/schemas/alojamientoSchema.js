import mongoose from 'mongoose';
import { Alojamiento } from '../entities/alojamientos/alojamiento.js'
import { Moneda } from '../entities/enums/moneda.js';
import { Caracteristica } from '../entities/enums/caracteristica.js';

const alojamientoSchema = new mongoose.Schema({
    anfitrion: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Usuario'
    },
    nombre: {
        type: String,
        required: true,
        trim: true
    },
    descripcion: {
        type: String,
        trim: true
    },
    precioPorNoche: {
        type: Number,
        min: [0, 'El precio por noche debe ser mayor a 0']
    },
    moneda: {
        type: String,
        enum: Object.values(Moneda), // Esto es un chiche de Mongoose que nos permite verificar si el String pertenezca al enum
        validate: {
            validator: function(unaMoneda) {
                return Object.values(Moneda).includes(unaMoneda)
            }, message: 'La moneda ingresada es inválida!'
        }
    },
    horarioCheckIn: {
        type: String,
        trim: true
    },
    horarioCheckOut: {
        type: String,
        trim: true
    },
    direccion: {
        type: {
            calle: {
                type: String,
                required: true,
                trim: true
            },
            altura: {
                type: String,
                required: true,
                trim: true
            },
            ciudad: {
                type: {
                    nombre: {
                        type: String,
                        trim: true,
                        required: true
                    },
                    pais: {
                        type: {
                            nombre: {
                                type: String,
                                required: true,
                                trim: true
                            }
                        },
                        required: true
                    }
                },
                required: true,
            },
            latitud: {
                type: String,
                trim: true
            },
            longitud: {
                type: String,
                trim: true
            }
        },
        required: true,
    },
    cantHuespedes: {
        type: Number,
        min: [0, '¡La cantidad de huéspedes máximos tiene que ser mayor a 0!']
    },
    caracteristicas: {
        type: [String],
        enum: Object.values(Caracteristica),
        validate: {
            validator: function(unasCaracteristicas) {
                return unasCaracteristicas.every(unaCaracteristica => Object.
                                                    values(Caracteristica).includes(unaCaracteristica))
            }, message: 'Una de las características es inválida!'
        }
    },
    reservas: [{
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Reserva'
    }],
    fotos: [{
        type: {
            descripcion: {
                type: String,
                trim: true
            },
            path: {
                type: String,
                trim: true,
                required: true//,
                //match: [/^.*\.(jpg|jpeg|png|webp)$/i, '¡El archivo debe ser una imagen válida!'] // Consideramos que 
            }
        }
    }]
}, {
    timestamps: true,
    collection: 'alojamientos'
}
)

// Esta linea tiene el objetivo de matchear el Schema con la Clase "alojamiento", es decir, para que el Schema pueda usar los metodos de alojamiento
alojamientoSchema.loadClass(Alojamiento)

// Esta linea tiene el objetivo de crear el modelo que relaciona a MongoDB con alojamiento, creando así, una coleccion llamada 'alojamientos'. MongoDB pluraliza el nombre automaticamente
export const alojamientoModel = mongoose.model('Alojamiento', alojamientoSchema)