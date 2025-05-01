import { FactoryCriterios } from "../models/entities/alojamientos/criteriosAlojamiento/factoryCriterio.js"
import { FiltroAlojamientos } from "../models/entities/alojamientos/filtroAlojamientos.js"

export class AlojamientoService {
    constructor(alojamientoRepository) {
        this.alojamientoRepository = alojamientoRepository
    }

    async findAll(reqQuery) {
        const { page = 1, limit = 20, ...parametrosCriterios } = reqQuery
        
        const numeroPaginas = Math.max(Number(page), 1)
        const numeroLimiteDePags = Math.min(Math.max(Number(limit), 1), 20)

        const alojamientosFiltrados = await this.obtenerAlojamientosFiltrados(numeroPaginas, numeroLimiteDePags, parametrosCriterios)
        // console.log(alojamientosFiltrados.length) // Hasta aca llega bien
        const totalAlojamientos = this.alojamientoRepository.countAll();
        const totalPaginas = Math.ceil(totalAlojamientos / numeroLimiteDePags); // Calculamos la cantidad total de paginas

        const alojamientosDTO = alojamientosFiltrados.map(alojamiento => this.toDTO(alojamiento))
        return {
            pagina: numeroPaginas,
            total_de_paginas: totalPaginas,
            alojamientos_por_pagina: numeroLimiteDePags,
            datos: alojamientosDTO
        } 
    }

    // Convertimos el alojamiento como tal a Data Transfer Object
    toDTO(alojamiento) { // ToDo
        return {
            id: alojamiento.id,
            nombre: alojamiento.nombre,
            anfitrion: alojamiento.anfitrion.nombre,
            precio: alojamiento.precioPorNoche,
            cantidadHuespedes: alojamiento.cantHuespedesMax // ToDo: ver bien qué devolver
        }
    }

    async obtenerAlojamientosFiltrados(numeroPaginas, numeroLimiteDePags, parametrosCriterios) {
        let alojamientos = await this.alojamientoRepository.findByPage(numeroPaginas, numeroLimiteDePags)
        const criteriosDeBusqueda = FactoryCriterios.crearCriterios(parametrosCriterios)
        let filtroDeAlojamiento = new FiltroAlojamientos()
        filtroDeAlojamiento.agregarTodoCriterio(criteriosDeBusqueda)
        return filtroDeAlojamiento.aplicarCriterios(alojamientos)
    }

}