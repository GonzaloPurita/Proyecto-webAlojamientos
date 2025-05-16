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

export function toReserva(reservaModel) {
  const rangoFechasClase = new RangoFechas(
    new Date(reservaModel.rangoFechas.fechaInicio), 
    new Date(reservaModel.rangoFechas.fechaFin)
  );

  const huesped = toUsuario(reservaModel.huespedReservador);
  // TODO: Hardcodeado para prueba cancelacion
  const alojamiento = alojamientoHardcodeado()

  // const alojamiento = toAlojamiento(reservaModel.alojamiento);

  const reserva = new Reserva(huesped, alojamiento, rangoFechasClase)
  reserva.cantHuespedes = reservaModel.cantHuespedes
  reserva.estado = reservaModel.estado
  return reserva
}

export function mapToReserva(reservasDTO, huespedesRepository, alojamientosRepository) {
  return reservasDTO.map(async reservaDTO => toReserva(reservaDTO, huespedesRepository, alojamientosRepository))
}

function toUsuario(huespedDocument){
  return new Usuario (
    huespedDocument.nombre,
    huespedDocument.email,
    huespedDocument.tipo
  )
}

function toAlojamiento(alojamientoDTO) {
  const ciudad = new Ciudad(
    alojamientoDTO.ciudad.nombre,
    new Pais(alojamientoDTO.ciudad.pais.nombre)
  );

  const direccion = new Direccion(
    alojamientoDTO.direccion.calle,
    alojamientoDTO.direccion.altura,
    ciudad
  );
  
  return new Alojamiento(
    toUsuario(alojamientoDTO.anfitrion),
    alojamientoDTO.nombre,
    direccion,
  );
}

function alojamientoHardcodeado(){
  return new Alojamiento(
    new Usuario (
      "pepe",
      "elAnfitrion@gmail.com",
      "anfitrion"
    ),
    "alojamiento 1",
    new Direccion(
      "calle 1",
      100,
      new Ciudad(
        "Bs As",
        new Pais("Argentina")
      )
    )
  )
}
