import { Ciudad } from "../models/entities/lugares/ciudad"
import { Direccion } from "../models/entities/lugares/direccion"
import { Pais } from "../models/entities/lugares/pais"
import { containsAll } from "../models/utils/funciones"

export class AlojamientoService {
    constructor(alojamientoRepository) {
        this.alojamientoRepository = alojamientoRepository
    }

    findall({ubicacion = null, precioMin = null, precioMax = null, cantHuespedes = null, caracteristicasBuscadas = [], page = 1 , limit = 20}) {
        const pageNum = Math.max(Number(page), 1)
        const limitNum = Math.min(Math.max(Number(limit), 1), 20)

        let alojamientos = this.alojamientoRepository.findByPage(pageNum, limitNum)
        alojamientos = alojamientos.filter(alojamiento => alojamiento.estaDisponible)

        if(ubicacion !== null) 
            alojamientos = alojamientos.filter(alojamiento => alojamiento.seUbicaEn(ubicacion)) //todo

        if(precioMin !== null || precioMax !== null)
            alojamientos = alojamientos.filter(alojamiento => alojamiento.tuPrecioEstaDentroDe(precioMin, precioMax))

        if(cantHuespedesMax !== null)
            alojamientos = alojamientos.filter(alojamiento => alojamiento.puedenAlojarse(cantHuespedes))

        if(caracteristicasBuscadas != []) {
            alojamientos = alojamientos.filter(alojamiento => alojamiento.tenesTodaCaracteristica(caracteristicasBuscadas))
        }

        const total_alojamientos = this.alojamientoRepository.countAll(); 
        const total_paginas = Math.ceil(total_alojamientos / limitNum); // Calculamos la cantidad total de paginas
        
        const alojamientosDTO = alojamientos.map(alojamiento => this.toDTO(alojamiento))
        return {
            pagina: pageNum,
            total_de_paginas: total_paginas,
            alojamientos_por_pagina: limitNum,
            datos: alojamientosDTO
        }
    }

    // Convertimos el alojamiento como tal a Data Transfer Object
    toDTO(alojamiento) { // ToDo
        return {
            nombre: alojamiento.nombre,
            anfitrion: alojamiento.anfitrion.nombre,
            precio: alojamiento.precioPorNoche,
            cantidadHuespedes: alojamiento.cantHuespedesMax
        }
    }

}