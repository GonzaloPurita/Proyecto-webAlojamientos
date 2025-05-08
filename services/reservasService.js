import { Alojamiento } from "../models/entities/alojamiento.js";
import { RangoFechas } from "../models/entities/rangoFechas.js";
import { Usuario } from "../models/entities/usuario.js";
import { Reserva } from "../models/entities/reservas/reserva.js";
import { Direccion } from "../models/entities/lugares/direccion.js";
import { Ciudad } from "../models/entities/lugares/ciudad.js";
import { Pais } from "../models/entities/lugares/pais.js";
import { toDTO, mapToDTO } from "../funcionesMAP.js";

export class ReservaService {
  constructor(reservasRepository, huespedesRepository, alojamientosRepository) {
    this.reservasRepository = reservasRepository
    this.huespedesRepository = huespedesRepository
    this.alojamientosRepository = alojamientosRepository
  }

  async findAll(reqQuery) { 
    const { page = 1, limit = 20, huespedId } = reqQuery  // el huespedId puede ser null o undefined, no hara ningun filtrado

    const pageNum = Math.max(Number(page), 1)
    const limitNum = Math.min(Math.max(Number(limit), 1), 100)

    let reservas = await this.reservasRepository.findByPage(pageNum, limitNum)  // reservasRepository.findByPage devuelve una promesa
    reservas = this.aplicarFiltrado(reservas, huespedId)  // TODO: no se si hacer el filtrado antes o despues de paginar
    // reservas = await Promise.all(reservas)

    const total = await this.reservasRepository.countAll()  // total de reservas en la base de datos
    const total_pages = Math.ceil(total / limitNum)  // total de paginas a mostrar
    
    const data = mapToDTO(reservas)
    return {  // retorno los datos paginados
      page: pageNum,
      per_page: limitNum,
      total: total,
      total_pages: total_pages,
      data: data,
    }
  }

  aplicarFiltrado(reservas, huespedId) {
    if(huespedId == null || huespedId == undefined) return reservas
    const reservasFiltradas = reservas.filter(reserva => {
      return reserva.huespedReservador.id == huespedId
    })
    return reservasFiltradas
  }

  async create(id, huespedId, alojamientoId, rangoFechas, cantHuespedes) {  // ya vienen como objetos js

    const huesped = await this.huespedesRepository.findById(huespedId)
    const alojamiento = await this.alojamientosRepository.findById(alojamientoId) // me devuelve el alojamiento como de la clase Alojamiento
    
    // TODO: Funcion aparte
    // const dataRangoFecha = JSON.parse(rangoFechas);  // de json a objeto js pelados
    const fechaInicio = new Date(rangoFechas.fechaInicio);
    const fechaFin = new Date(rangoFechas.fechaFin);
    const nuevoRango = new RangoFechas(fechaInicio, fechaFin);

    // if (!alojamiento.estasDisponibleEn(nuevoRango)) {
    //   throw new RangoNoDisponibleError(nuevoRango) //TODO: Crear error personalizado
    // }
    
    // if (!alojamiento.puedenAlojarse(cantHuespedes)) {
    //   throw new CantidadHuespedesInvalidaError(cantHuespedes) //TODO: Crear error personalizado
    // }

    const nuevaReserva = new Reserva(huesped, alojamiento, nuevoRango)
    nuevaReserva.cantHuespedes = cantHuespedes
    nuevaReserva.id = id
    await this.reservasRepository.save(nuevaReserva)
    return toDTO(nuevaReserva)
  }
}





  

  