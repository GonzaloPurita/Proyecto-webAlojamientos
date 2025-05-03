import { Reserva } from "../models/entities/reservas/reserva.js"

export class ReservaService {
  constructor(reservasRepository, huespedesRepository, alojamientosRepository) {
      this.reservasRepository = reservasRepository
      this.huespedesRepository = huespedesRepository
      this.alojamientosRepository = alojamientosRepository
  }

  async findAll(req, res) { 
    await this.reservasRepository.findAll();
  }

  async create(reservaDTO) {
    const { huespedReservadorID, alojamientoID, rangoFechas, cantHuespedes } = reservaDTO;

    const huesped = await this.huespedesRepository.findById(huespedReservadorID)  
    const alojamiento = await this.alojamientosRepository.findById(alojamientoID) // me devuelve el alojamiento como de la clase Alojamiento
    
    // TODO: Funcion aparte
    const dataRangoFecha = JSON.parse(rangoFechas);  // de json a objeto js  TODO: esta bien parseado?
    const stringFechaInicio = dataRangoFecha.fechaInicio;
    const stringFechaFin = dataRangoFecha.fechaFin;
    const fechaInicio = new Date(stringFechaInicio);
    const fechaFin = new Date(stringFechaFin);
    const nuevoRango = new RangoFechas(fechaInicio, fechaFin);

    // if (!alojamiento.estasDisponibleEn(nuevoRango)) {
    //   throw new RangoNoDisponibleError(nuevoRango) //TODO: Crear error personalizado
    // }
    
    // if (!alojamiento.puedenAlojarse(cantHuespedes)) {
    //   throw new CantidadHuespedesInvalidaError(cantHuespedes) //TODO: Crear error personalizado
    // }
    
    const nuevaReserva = new Reserva(huesped, alojamiento, nuevoRango)
    await this.reservasRepository.save(nuevaReserva)
    return this.toDTO(nuevaReserva)  // TODO: hay que parsear la reserva a un DTO de salida para reservas
  }
}





  

  