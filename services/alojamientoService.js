import { Alojamiento } from "../models/entities/alojamientos/alojamiento.js"
import { FactoryCriterios } from "../models/entities/alojamientos/criteriosAlojamiento/factoryCriterio.js"
import { FiltroAlojamientos } from "../models/entities/alojamientos/filtroAlojamientos.js"
import { Direccion } from "../models/entities/lugares/direccion.js"
import { Pais } from "../models/entities/lugares/pais.js"
import { Ciudad } from "../models/entities/lugares/ciudad.js"
import { NotFoundError, ValidationError, CastError } from "../errors/birbnbError.js"
import { UsuarioRepository } from "../models/repositories/usuarioRepository.js"
import { Usuario } from "../models/entities/usuario.js"
import { isValidObjectId } from "mongoose"
import { ReservasRepository } from "../models/repositories/reservaRepository.js"
import { Foto } from "../models/entities/foto.js"
import { AlojamientoBuilder } from "../models/builders/AlojamientoBuilder.js";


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

    async findById(id) {
        if(!isValidObjectId(id)) {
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
        const {nombre,
            anfitrionID, 
            direccion, 
            descripcion, 
            precioPorNoche, 
            moneda, 
            horarioCheckIn, 
            horarioCheckOut, 
            cantHuespedes, 
            caracteristicas, 
            fotos} = alojamiento
        if(!nombre || !anfitrionID || !direccion) {
            throw new ValidationError("¡Faltan campos para crear un alojamiento!")
        }

        const anfitrion = await this.usuarioRepository.findById(anfitrionID)
        if(!anfitrion) {
            throw new NotFoundError("¡Anfitrion no encontrado!")
        }

        const paisAlojamiento = new Pais(direccion.ciudad.pais.nombre)
        const ciudadAlojamiento = new Ciudad(direccion.ciudad.nombre, paisAlojamiento)
        const direccionAlojamiento = new Direccion(direccion.calle, Number(direccion.altura), ciudadAlojamiento)
        const alojamientoNuevo = new Alojamiento(anfitrion, nombre, direccionAlojamiento)
        // const reservas = await Promise.all(reservasIDs.map(rID => this.reservaRepository.findById(rID))) // ToDo: validacion
        
        const fotosAlojamiento = fotos.map(fotoData => new Foto(fotoData.descripcion, fotoData.path))  // ToDo: validacion
        //alojamientoNuevo.agregarTodaReserva(reservas)
        alojamientoNuevo.agregarTodaFoto(fotosAlojamiento)
        alojamientoNuevo.agregarTodaCaracteristica(caracteristicas)
        alojamientoNuevo.precioPorNoche = precioPorNoche
        alojamientoNuevo.cantHuespedes = cantHuespedes
        alojamientoNuevo.moneda = moneda
        alojamientoNuevo.descripcion = descripcion
        alojamientoNuevo.horarioCheckIn = horarioCheckIn
        alojamientoNuevo.horarioCheckOut = horarioCheckOut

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

    async obtenerAlojamientosPaginados(numeroPaginas, numeroLimiteDePags, parametrosCriterios) {
        const alojamientos = await this.alojamientoRepository.findAll(parametrosCriterios, numeroPaginas, numeroLimiteDePags)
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

    obtenerMaximoNumero(numero) {
        return Math.max(Number(numero), 1)
    }

    obtenerCantPags(totalAlojamientos, numeroLimiteDePags) {
        return Math.ceil(totalAlojamientos / numeroLimiteDePags)
    }
}