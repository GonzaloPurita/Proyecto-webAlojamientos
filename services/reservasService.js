import { Reserva } from "../models/entities/reservas/reserva"

export class ReservaService {
    constructor(reservasRepository) {
        this.reservasRepository = reservasRepository
    }

    async create(huespedReservadorID, alojamientoID, rangoFechas, cantHuespedesString) {  // huespedReservador es un id, al igual que alojamiento
        const huesped = await this.huespedesRepository.findById(huespedReservadorID)
        const alojamiento = await this.alojamientosRepository.findById(alojamientoID)
        
        // TODO: Funcion aparte
        const dataRangoFecha = JSON.parse(rangoFechas);  // de json a objeto js
        const stringFechaInicio = dataRangoFecha.fechaInicio;
        const stringFechaFin = dataRangoFecha.fechaFin;
        const fechaInicio = new Date(stringFechaInicio);
        const fechaFin = new Date(stringFechaInicio);
        const rangoConsultado = new RangoFechas(fechaInicio, fechaFin);

        const cantHuespedes = Number(cantHuespedesString);

        if (!alojamiento.estasDisponibleEn(rangoConsultado)) {
          throw new RangoNoDisponibleError(rangoConsultado) //TODO: Crear error personalizado
        }
        
        if (!alojamiento.puedenAlojarse(cantHuespedes)) {
          throw new CantidadHuespedesInvalidaError(cantHuespedes) //TODO: Crear error personalizado
        }
        
        const nuevaReserva = new Reserva(huesped, alojamiento, rangoConsultado)
        await this.reservasRepository.save(nuevaReserva)  // TODO: Implementar el save en el repositorio de reservas
        return this.mapToDataObjectReserva(nuevaReserva)  // TODO: hay que parsear la reserva a un DTO de salida para reservas
    }
}





  

  