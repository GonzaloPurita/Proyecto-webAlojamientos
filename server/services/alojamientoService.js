import { Alojamiento } from "../models/entities/alojamientos/alojamiento.js"
import { Direccion } from "../models/entities/lugares/direccion.js"
import { Pais } from "../models/entities/lugares/pais.js"
import { Ciudad } from "../models/entities/lugares/ciudad.js"
import { NotFoundError, ValidationError, CastError, ConflictError } from "../errors/birbnbError.js"
import mongoose from "mongoose"
import { Foto } from "../models/entities/foto.js"
import { TipoDeUsuario } from "../models/entities/enums/tipoDeUsuario.js"
import { Moneda } from "../models/entities/enums/moneda.js"
import { Caracteristica } from "../models/entities/enums/caracteristica.js"
import { AlojamientoFactory } from "../models/entities/alojamientos/alojamientoFactory.js"

export class AlojamientoService {
    constructor(alojamientoRepository, usuarioRepository) {
        this.alojamientoRepository = alojamientoRepository
        this.usuarioRepository = usuarioRepository
    }

    async findAll(reqQuery) {
        const { page = 1, limit = 20, ...parametrosCriterios } = reqQuery
        const numeroPaginas = this.obtenerMaximoNumero(page)
        const numeroLimiteDePags = Math.min(this.obtenerMaximoNumero(limit), 20)
        const alojamientosPaginados = await this.obtenerAlojamientosPaginados(numeroPaginas, numeroLimiteDePags, parametrosCriterios)
        return alojamientosPaginados
    }

    async findReservasAnfitrion(id) {
        const alojamientosPaginados = await this.findAll({})
        const reservas = alojamientosPaginados.datos
            .filter(alojamiento => alojamiento.anfitrion == id)
            .flatMap(alojamiento => alojamiento.reservas || [])
        return reservas
    }
    
    async findByIdAnfitrion(idAnfitrion) {
        const alojamientosPaginados = await this.findAll({})
        const alojamientos = alojamientosPaginados.datos
            .filter(alojamiento => alojamiento.anfitrion == idAnfitrion)
        return alojamientos
    }

    async findById(id) {
        if(!mongoose.isValidObjectId(id)) {
            throw new CastError(`¡El ID: ${id} no es válido!`)
        }

        const alojamiento = await this.alojamientoRepository.findById(id)
        if(!alojamiento) {
            throw new NotFoundError(`¡El Alojamiento con ID:${id} no existe!`)
        }

        const alojamientoDTO = this.toDTO(alojamiento)
        return alojamientoDTO
    }

    async create(alojamiento) {
        const {anfitrion, ...dataAlojamiento} = alojamiento
        if(!anfitrion) {
            throw new ValidationError("¡Faltan campos para crear un alojamiento!")
        }

        const anfitrionRecuperado = await this.usuarioRepository.findById(anfitrion)
        const alojamientoNuevo = new AlojamientoFactory(anfitrionRecuperado, dataAlojamiento).crear()
        const alojamientoGuardado = await this.alojamientoRepository.save(alojamientoNuevo)
        
        return this.toDTO(alojamientoGuardado)
    }

    // Convertimos el alojamiento como tal a Data Transfer Object
    toDTO(alojamiento) { 
        return {
            id: alojamiento._id,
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

    async obtenerAlojamientosPaginados(numeroPaginas, numeroLimiteDePags, parametrosCriterios) {
        const alojamientos = await this.alojamientoRepository.findAll(parametrosCriterios, numeroPaginas, numeroLimiteDePags)

        if(alojamientos.length == 0) {
            throw new NotFoundError("¡Alojamientos no encontrados!")
        }
        
        const totalAlojamientos = await this.alojamientoRepository.countAll()
        const totalPaginas = this.obtenerCantPags(totalAlojamientos, numeroLimiteDePags)  // Calculamos la cantidad total de paginas
        const alojamientosDTO = alojamientos.map(alojamiento => this.toDTO(alojamiento))
        return {
            pagina: numeroPaginas,
            total_de_paginas: totalPaginas,
            alojamientos_por_pagina: numeroLimiteDePags,
            datos: alojamientosDTO
        }
    }

    async agregarReserva(alojamientoId, reserva) {
        const alojamiento = await this.alojamientoRepository.findById(alojamientoId)
        if(!alojamiento) {
            throw new NotFoundError(`El ID:${alojamientoId} no pertenece a ningún alojamiento!`)
        }
        alojamiento.agregarReserva(reserva)
        const alojamientoConReserva = await this.alojamientoRepository.save(alojamiento)
        return alojamientoConReserva
    }

    obtenerMaximoNumero(numero) {
        return Math.max(Number(numero), 1)
    }

    obtenerCantPags(totalAlojamientos, numeroLimiteDePags) {
        return Math.ceil(totalAlojamientos / numeroLimiteDePags)
    }
}