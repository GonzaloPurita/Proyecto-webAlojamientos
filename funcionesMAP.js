import { Reserva } from "./models/entities/reservas/reserva.js";
import { Alojamiento } from "./models/entities/alojamientos/alojamiento.js"
import { Usuario } from "./models/entities/usuario.js";
import { Direccion } from "./models/entities/lugares/direccion.js";
import { Ciudad } from "./models/entities/lugares/ciudad.js";
import { Pais } from "./models/entities/lugares/pais.js";
import { RangoFechas } from "./models/entities/rangoFechas.js";
import { EstadoReserva } from "./models/entities/enums/estadoReserva.js";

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

export function toDTO(reserva) {
  const reservaDTO = {
    id: reserva._id,
    huesped: {
      nombre: reserva.huespedReservador.nombre,
      email: reserva.huespedReservador.email,
      tipo: reserva.huespedReservador.tipo,
    },
    alojamiento: reserva.alojamiento._id,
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

export function toUsuario(huespedDocument){
  return new Usuario (
    huespedDocument.nombre,
    huespedDocument.email,
    huespedDocument.tipo
  )
}

export function toAlojamiento(alojamientoDTO) {
  const ciudad = new Ciudad(
    alojamientoDTO.direccion.ciudad.nombre,
    new Pais(alojamientoDTO.direccion.ciudad.pais.nombre)
  );

  const direccion = new Direccion(
    alojamientoDTO.direccion.calle,
    alojamientoDTO.direccion.altura,
    ciudad
  );
  
  const alojamiento = new Alojamiento(
    toUsuario(alojamientoDTO.anfitrion),
    alojamientoDTO.nombre,
    direccion,
  );

  alojamiento.precioPorNoche = alojamientoDTO.precioPorNoche
  alojamiento.cantHuespedes = alojamientoDTO.cantHuespedes
  // alojamiento.moneda = alojamientoDTO.moneda
  // alojamiento.descripcion = alojamientoDTO.descripcion
  // alojamiento.horarioCheckIn = alojamientoDTO.horarioCheckIn
  // alojamiento.horarioCheckOut = alojamientoDTO.horarioCheckOut
  // alojamiento.caracteristicas = alojamientoDTO.caracteristicas
  // alojamiento.reservas = alojamientoDTO.reservas.map(toReserva)
  // alojamiento.fotos = alojamientoDTO.fotos
  // alojamiento.anfitrion = toUsuario(alojamientoDTO.anfitrion)

  return alojamiento
}

export function toReserva(reservaDTO) {
  const reserva = new Reserva(
    toUsuario(reservaDTO.huespedReservador),
    toAlojamiento(reservaDTO.alojamiento),
    new RangoFechas(
      new Date(reservaDTO.rangoFechas.fechaInicio),
      new Date(reservaDTO.rangoFechas.fechaFin)
    )
  )
  reserva.cantHuespedes = reservaDTO.cantHuespedes
  reserva.estado = EstadoReserva.PENDIENTE
  reserva.precioPorNoche = reservaDTO.precioPorNoche
  reserva.fechaAlta = new Date()

  return reserva
}