import { Alojamiento } from "../models/entities/alojamientos/alojamiento.js"
import { FactoryCriterios } from "../models/entities/alojamientos/criteriosAlojamiento/factoryCriterio.js"
import { FiltroAlojamientos } from "../models/entities/alojamientos/filtroAlojamientos.js"
import { Direccion } from "../models/entities/lugares/direccion.js"
import { Pais } from "../models/entities/lugares/pais.js"
import { Ciudad } from "../models/entities/lugares/ciudad.js"

export class AlojamientoService {
    constructor(alojamientoRepository) {
        this.alojamientoRepository = alojamientoRepository
    }

    async findAll(reqQuery) {
        const { page = 1, limit = 20, ...parametrosCriterios } = reqQuery

        const numeroPaginas = Math.max(Number(page), 1)
        const numeroLimiteDePags = Math.min(Math.max(Number(limit), 1), 20)
        
        const alojamientos = await this.alojamientoRepository.findAll(parametrosCriterios, page, limit)
        
        const totalAlojamientos = await this.alojamientoRepository.countAll()
   
        const totalPaginas = Math.ceil(totalAlojamientos / numeroLimiteDePags) // Calculamos la cantidad total de paginas
        
        const alojamientosDTO = alojamientos.map(alojamiento => this.toDTO(alojamiento))
        return {
            pagina: numeroPaginas,
            total_de_paginas: totalPaginas,
            alojamientos_por_pagina: numeroLimiteDePags,
            datos: alojamientosDTO
        }
    }

    async findById(id) {
        const alojamiento = await this.alojamientoRepository.findById(id)
        return alojamiento ? this.toDTO(alojamiento) : null
    }

    async create(alojamiento) {
        const { nombre, usuarioId, direccion} = alojamiento
        
        const paisAlojamiento = new Pais(direccion.ciudad.pais.nombre)
        const ciudadAlojamiento = new Ciudad(direccion.ciudad.nombre, paisAlojamiento)
        const direccionAlojamiento = new Direccion(direccion.calle, direccion.altura, ciudadAlojamiento)
        const alojamientoNuevo = new Alojamiento(anfitrion, nombre, direccionAlojamiento)
        const alojamientoGuardado = await this.alojamientoRepository.save(alojamientoNuevo)
        return this.toDTO(alojamientoGuardado)

    }

    // Convertimos el alojamiento como tal a Data Transfer Object
    toDTO(alojamiento) { 
        return {
            id: alojamiento.id,
            anfitrion: alojamiento.anfitrion,
            nombre: alojamiento.nombre,
            descripcion: alojamiento.descripcion,
            precioPorNoche: alojamiento.precioPorNoche,
            moneda: alojamiento.moneda,
            horarioCheckIn: alojamiento.horarioCheckIn,
            horarioCheckOut: alojamiento.horarioCheckOut,
            direccion: alojamiento.direccion,
            cantHuespedes: alojamiento.cantHuespedes,
            caracteristicas: alojamiento.caracteristicas,
            reservas: alojamiento.reservas,
            fotos: alojamiento.fotos
        }
    }
}