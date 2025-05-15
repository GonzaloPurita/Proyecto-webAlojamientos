import { RangoFechas } from "../models/entities/rangoFechas.js";
import { Reserva } from "../models/entities/reservas/reserva.js";
import { toDTO, mapToDTO, toReserva } from "../funcionesMAP.js";
import { ConflictError } from "../models/excepciones/conflictError.js";
import mongoose from "mongoose";
import { EstadoReserva } from "../models/entities/enums/estadoReserva.js";
import { CambioEstadoReserva } from "../models/entities/reservas/cambioEstadoReserva.js";
import { Alojamiento } from "../models/entities/alojamiento.js";
import { Usuario } from "../models/entities/usuario.js";
import { Direccion } from "../models/entities/lugares/direccion.js";

export class ReservaService {
  constructor(reservasRepository, huespedesRepository, alojamientosRepository) {
    this.reservasRepository = reservasRepository
    this.huespedesRepository = huespedesRepository
    this.alojamientosRepository = alojamientosRepository
  }

  async findAll(reqQuery) { 
    const { page, limit, ...parametrosCriterios } = reqQuery  // el huespedId puede ser null o undefined, no hara ningun filtrado

    const pageNum = Math.max(Number(page), 1)
    const limitNum = Math.min(Math.max(Number(limit), 1), 100)

    let reservas = await this.reservasRepository.findByPage(pageNum, limitNum, parametrosCriterios)  // reservasRepository.findByPage devuelve una promesa
    //reservas = this.aplicarFiltrado(reservas, huespedId)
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

  async findById(id) {
    const reserva = await this.reservasRepository.findById(id);
    return toDTO(reserva);
  }

  async create(reserva) {  // reserva viene como DTO
    const { huespedId, alojamientoId, rangoFechas, cantHuespedes, precioPorNoche } = reserva;   

    if(cantHuespedes <= 0) {
      throw new ConflictError('La cantidad de huespedes no puede ser menor a 1');
    }

    const huesped = await this.huespedesRepository.findById(huespedId)
    const alojamiento = await this.alojamientosRepository.findById(alojamientoId) // me devuelve el alojamiento como de la clase Alojamiento
    
    // TODO: Funcion aparte desde aca
    // const dataRangoFecha = JSON.parse(rangoFechas);  // de json a objeto js pelados
    const fechaInicio = new Date(rangoFechas.fechaInicio);
    const fechaFin = new Date(rangoFechas.fechaFin);
    const nuevoRango = new RangoFechas(fechaInicio, fechaFin);

    if (!alojamiento.estasDisponibleEn(nuevoRango)) {
      throw new ConflictError(`El alojamiento no está disponible en el rango de fechas: ${rangoFechas.fechaInicio} - ${rangoFechas.fechaFin}`);
    }
    
    // if (!alojamiento.puedenAlojarse(cantHuespedes)) {
    //   throw new ConflictError(`No pueden alojarse ${cantHuespedes} en el alojamiento`);  // TODO: esto se va a romper porque alojamiento es un documento de mongoose
    // }

    const nuevaReserva = new Reserva(huesped, alojamiento, nuevoRango)
    nuevaReserva.estado = EstadoReserva.PENDIENTE
    nuevaReserva.cantHuespedes = cantHuespedes
    nuevaReserva.precioPorNoche = precioPorNoche

    nuevaReserva.fechaAlta = new Date();
    // TODO: hasta aca

    const reservGuardada = await this.reservasRepository.save(nuevaReserva)
    return toDTO(reservGuardada)
  }

  async delete(id) {
    const deleted = await this.reservasRepository.deleteById(id);
    return deleted;
  }

  async update(id, reserva) {
    reserva.id = id;
    const reservaActualizada = await this.reservasRepository.save(reserva);
    return toDTO(reservaActualizada);
  }
  
  async updateCancelacion(id, reserva) {
    reserva.id = id;

    if (reserva.rangoFechas.fechaInicio > Date.now()) {
      throw new ConflictError(`Las cancelaciones debian realizarse antes de iniciar la reserva: ${reserva.rangoFechas.fechaInicio}`);
    }

    if (reserva.estado == EstadoReserva.CANCELADA) {
      throw new ConflictError(`La reserva ya ha sido cancelada`);
    }

    // TODO: Esto podría realizarse directo en la reserva?
    // TODO: Esto podría hacerse en una función
    const huesped = new Usuario(
      reserva.huesped.nombre,
      reserva.huesped.email,
      reserva.huesped.tipo
    )

    // TODO: ------------- Esto está harcodeado porque lo integramos con lo de los chicos -------------
    const argentina = new Pais("Argentina");
    const buenosAires = new Ciudad("Buenos Aires", argentina);
    const direccion = new Direccion("Avenida Corrientes", 1234, buenosAires);
    const alojamiento = new Alojamiento(huesped, "Alojamiento Hardcodeado", new Direccion())
    // TODO: -------------------------------------------------------------------------------------------

    const reservaInstancia =  await toReserva(reserva, huesped, alojamiento)
    const notificacion = reservaInstancia.actualizarEstado(EstadoReserva.CANCELADA)
    
    const cambioEstado = new CambioEstadoReserva(
      EstadoReserva.CANCELADA,
      reserva,
      reserva.huespedReservador
    )
    reservaInstancia.agregarCambiosDeEstado(cambioEstado)
    reserva = toDTO(reservaInstancia)
    
    const reservaCancelada = await this.reservasRepository.save(reserva);
    return toDTO(reservaCancelada);
  }
}





  

  