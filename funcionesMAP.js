import { Reserva } from "./models/entities/reservas/reserva.js";
import { Alojamiento } from "./models/entities/alojamiento.js";
import { Usuario } from "./models/entities/usuario.js";
import { Direccion } from "./models/entities/lugares/direccion.js";
import { Ciudad } from "./models/entities/lugares/ciudad.js";
import { Pais } from "./models/entities/lugares/pais.js";
import { RangoFechas } from "./models/entities/rangoFechas.js";
import { HuespedesRepository } from "./models/repositories/huespedesRepository.js";
import { AlojamientoRepository } from "./models/repositories/alojamientosRepository.js";

// TO DTO posta

export function toDTOReservaOutput(reserva) {
  return {
    id: reserva.id,
    huesped: {
      id: reserva.huesped.id,
      nombre: reserva.huesped.nombre,
    },
    alojamiento: {
        id: reserva.alojamiento.id,
        nombre: reserva.alojamiento.nombre,
    },
    rangoFechas: {
        fechaInicio: reserva.rangoFechas.fechaInicio.toISOString(),
        fechaFin: reserva.rangoFechas.fechaFin.toISOString(),
    },
    estado: reserva.estado,
  };
}

export function toDTOReservaInput(reserva) {
  const { huespedId, alojamientoId, rangoFechas, cantHuespedes } = reserva;

  const rangoFechasObj = {
    fechaInicio: new Date(rangoFechas.fechaInicio),
    fechaFin: new Date(rangoFechas.fechaFin),
  };

  return {
    huespedId,
    alojamientoId,
    rangoFechas: rangoFechasObj,
    cantHuespedes,
  };
}

export function mapToDTOReservaInput(reservas) {
  return reservas.map(toDTOReservaInput);
}

export function mapToDTOReservaOutput(reservas) {
  return reservas.map(toDTOReservaOutput);
}


// FROM DTO

/*export function toReserva(reservaDTO) {
  // TODO
}*/

/*export function mapToReserva(reservasDTO) {
  return reservasDTO.map(toReserva);
}*/

// MAP GENERICO

export function toDTO(reserva) {
  const reservaDTO = {
    id: reserva._id,
    huesped: {
      nombre: reserva.huespedReservador.nombre,
      email: reserva.huespedReservador.email,
      tipo: reserva.huespedReservador.tipo,
    },
    // alojamientoId: reserva.alojamiento.id,
    rangoFechas: {
      fechaInicio: reserva.rangoFechas.fechaInicio.toISOString(),
      fechaFin: reserva.rangoFechas.fechaFin.toISOString(),
    },
    cantHuespedes: reserva.cantHuespedes,
    estado: reserva.estado,
    precioPorNoche: reserva.precioPorNoche,
    fechaAlta: reserva.fechaAlta.toISOString()
  };
  return reservaDTO
}

export function mapToDTO(reservas) {
  return reservas.map(toDTO);
}

export async function toReserva(reservaDTO, huespedesRepository, alojamientosRepository) {
  const { huespedId, alojamientoId, rangoFechas, cantHuespedes, estado} = reservaDTO;

  const rangoFechasObj = {
    fechaInicio: new Date(rangoFechas.fechaInicio),
    fechaFin: new Date(rangoFechas.fechaFin),
  };
  const rangoFechasClase = new RangoFechas(rangoFechasObj.fechaInicio, rangoFechasObj.fechaFin);

  const huesped = await huespedesRepository.findById(huespedId)
  const alojamiento = await alojamientosRepository.findById(alojamientoId)

  const reserva = new Reserva(huesped, alojamiento, rangoFechasClase)
  reserva.cantHuespedes = cantHuespedes
  reserva.estado = estado
  return reserva
}

export function mapToReserva(reservasDTO, huespedesRepository, alojamientosRepository) {
  return reservasDTO.map(async reservaDTO => toReserva(reservaDTO, huespedesRepository, alojamientosRepository))
}