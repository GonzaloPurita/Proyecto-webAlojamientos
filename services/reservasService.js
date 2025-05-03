import { Alojamiento } from "../models/entities/alojamiento.js";
import { RangoFechas } from "../models/entities/rangoFechas.js";
import { Usuario } from "../models/entities/usuario.js";
import { Reserva } from "../models/entities/reservas/reserva.js"
import { Direccion } from "../models/entities/lugares/direccion.js";
import { Ciudad } from "../models/entities/lugares/ciudad.js";
import { Pais } from "../models/entities/lugares/pais.js";
import { toDTO } from "../funcionesMAP.js";

export class ReservaService {
  constructor(reservasRepository, huespedesRepository, alojamientosRepository) {
      this.reservasRepository = reservasRepository
      this.huespedesRepository = huespedesRepository
      this.alojamientosRepository = alojamientosRepository
  }

  async findAll(req, res) { 
    await this.reservasRepository.findAll();
  }

  async create(huespedId, alojamientoId, rangoFechas, cantHuespedes) {  // ya vienen como objetos js

    // const huesped = await this.huespedesRepository.findById(huespedReservadorID)
    // const alojamiento = await this.alojamientosRepository.findById(alojamientoID) // me devuelve el alojamiento como de la clase Alojamiento
    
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

    const huesped = new Usuario('gonza', '@', 'huesped')
    huesped.id = huespedId
    const alojamiento = new Alojamiento(new Usuario('gonza', '@', 'huesped'), 'alojamiento', new Direccion('calle', '10', new Ciudad('ciudad', new Pais('pais'))))
    alojamiento.id = alojamientoId

    const nuevaReserva = new Reserva(huesped, alojamiento, nuevoRango)
    nuevaReserva.cantHuespedes = cantHuespedes
    await this.reservasRepository.save(nuevaReserva)
    return toDTO(nuevaReserva)  // TODO: hay que parsear la reserva a un DTO de salida para reservas
  }
}





  

  