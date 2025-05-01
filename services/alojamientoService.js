
export class AlojamientoService {
    constructor(alojamientoRepository) {
        this.alojamientoRepository = alojamientoRepository
    }

    findall(reqQuery) {
        const { page = 1, limit = 20, ...parametrosCriterios } = reqQuery
        
        const numeroPaginas = Math.max(Number(page), 1)
        const numeroLimiteDePags = Math.min(Math.max(Number(limit), 1), 20)

        const alojamientosFiltrados = this.obtenerAlojamientosFiltrados(numeroPaginas, numeroLimiteDePags, parametrosCriterios)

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
            cantidadHuespedes: alojamiento.cantHuespedesMax
        }
    }

    obtenerAlojamientosFiltrados(numeroPaginas, numeroLimiteDePags, parametrosCriterios) {
        let alojamientos = this.alojamientoRepository.findByPage(numeroPaginas, numeroLimiteDePags)
        const criteriosDeBusqueda = FactoryCriterio.crearCriterios(parametrosCriterios)
        const filtroDeAlojamiento = new FiltroAlojamientos()
        filtroDeAlojamiento.agregarTodoCriterio(criteriosDeBusqueda)
        return filtroDeAlojamiento.aplicarCriterios(alojamientos)
    }

}