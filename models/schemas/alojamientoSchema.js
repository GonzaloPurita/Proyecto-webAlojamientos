import mongoose from 'mongoose';
import alojamiento from '../entities/alojamientos/alojamiento.js'

const alojamientoSchema = new mongoose.Schema({
    anfitrion: {
        type: {
            nombre: {
                type: String,
                required: true,
                trim: true
            },
            email: {
                type: String,
                trim: true,
                match: [/^[^\s@]+@[^\s@]+\.[^\s@]+$/, '¡Email inválido!']
            }
        },
        required: true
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
        enum: Object.values(Moneda) // Esto es un chiche de Mongoose que nos permite verificar si el String pertenezca al enum
    },
    horaroCheckIn: {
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
        trim: true
    },
    cantHuespedMax: {
        type: Number,
        min: [0, '¡La cantidad de huéspedes máximos tiene que ser mayor a 0!']
    },
    caracteristicas: {
        type: [String],
        enum: Object.values(Caracteristica)

    },
    reserva: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'reserva'
    },
    fotos: {
        type: {
            descripcion: {
                type: String,
                trim: true
            },
            path: {
                type: String,
                trim: true,
                required: true,
                match: [/^.*\.(jpg|jpeg|png|webp)$/i, '¡El archivo debe ser una imagen válida!'] // Consideramos que 
            }
        }
    }
})

// Esta linea tiene el objetivo de matchear el Schema con la Clase "alojamiento", es decir, para que el Schema pueda usar los metodos de alojamiento
alojamientoSchema.loadClass(alojamiento)

// Esta linea tiene el objetivo de crear el modelo que relaciona a MongoDB con alojamiento, creando así, una coleccion llamada 'alojamientos'. MongoDB pluraliza el nombre automaticamente
export const alojamientoModel = mongoose.model('alojamiento', alojamientoSchema)