import { Ciudad } from "../models/entities/lugares/ciudad"
import { Direccion } from "../models/entities/lugares/direccion"
import { Pais } from "../models/entities/lugares/pais"
import { containsAll } from "../models/utils/funciones"
import { Filtro } from "../models/entities/filtro"

export class AlojamientoService {
    constructor(alojamientoRepository) {
        this.alojamientoRepository = alojamientoRepository
    }

    findall({ubicaciones = null, precioMin = null, precioMax = null, cantHuespedes = null, caracteristicasBuscadas = [], page = 1 , limit = 20}) {
        const numeroPaginas = Math.max(Number(page), 1)
        const numeroLimiteDePags = Math.min(Math.max(Number(limit), 1), 20)

        let alojamientos = this.alojamientoRepository.findByPage(pageNum, limitNum)
        // alojamientos = alojamientos.filter(alojamiento => alojamiento.estaDisponible)
        // alojamientos = this.filtrarAlojamientos(alojamientos, {ubicacion, precioMin , precioMax , cantHuespedes , caracteristicasBuscadas});

        const filtros = new Filtro(precioMin, precioMax, cantHuespedes)
        filtros.agregarTodaUbicacion(ubicaciones)
        filtros.agregarTodaCaracteristica(caracteristicasBuscadas)

        // ToDo

        const totalAlojamientos = this.alojamientoRepository.countAll(); 
        const totalPaginas = Math.ceil(totalAlojamientos / numeroLimiteDePags); // Calculamos la cantidad total de paginas
        
        const alojamientosDTO = alojamientos.map(alojamiento => this.toDTO(alojamiento))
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

    

    // filtrarAlojamientos(alojamientos, filtros) {
    //     const filtrosDisponibles = [
    //         {
    //             aplicar: ({ ubicacion }) => ubicacion !== null,
    //             cumple: (alojamiento, { ubicacion }) => alojamiento.seUbicaEn(ubicacion)
    //         },
    //         {
    //             aplicar: ({ precioMin, precioMax }) => precioMin !== null || precioMax !== null,
    //             cumple: (alojamiento, { precioMin, precioMax }) => alojamiento.tuPrecioEstaDentroDe(precioMin, precioMax)
    //         },
    //         {
    //             aplicar: ({ cantHuespedes }) => cantHuespedes !== null,
    //             cumple: (alojamiento, { cantHuespedes }) => alojamiento.puedenAlojarse(cantHuespedes)
    //         },
    //         {
    //             aplicar: ({ caracteristicasBuscadas }) => caracteristicasBuscadas && caracteristicasBuscadas.length > 0,
    //             cumple: (alojamiento, { caracteristicasBuscadas }) => alojamiento.tenesTodaCaracteristica(caracteristicasBuscadas)
    //         }
    //     ];

    //     return alojamientos.filter(alojamiento =>
    //         filtrosDisponibles.every(filtro => {
    //             if (filtro.aplicar(filtros)) {
    //                 return filtro.cumple(alojamiento, filtros);
    //             }
    //             return true; // si no aplica, no filtra nada
    //         })
    //     );
    // }

}