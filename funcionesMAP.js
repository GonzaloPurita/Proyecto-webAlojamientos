// TO DTO posta

export function toDTOReservaOutput(reserva) {  // TODO: el output deveria devolver todos los datos de la reserva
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
  return {
    id: reserva.id,
    alojamientoId: reserva.alojamiento.id,
    rangoFechas: {
      fechaInicio: reserva.rangoFechas.fechaInicio.toISOString(),
      fechaFin: reserva.rangoFechas.fechaFin.toISOString(),
    },
    cantHuespedes: reserva.cantHuespedes,
  };
}

export function mapToDTO(reservas) {
  return reservas.map(toDTO);
}

export function toReserva(reservaDTO) {
  const { huespedId, alojamientoId, rangoFechas, cantHuespedes } = reservaDTO;

  const rangoFechasObj = {
    fechaInicio: new Date(rangoFechas.fechaInicio),
    fechaFin: new Date(rangoFechas.fechaFin),
  };

  return new Reserva(huespedId, alojamientoId, rangoFechasObj, cantHuespedes);
}

export function mapToReserva(reservasDTO) {
  return reservasDTO.map(toReserva);
}