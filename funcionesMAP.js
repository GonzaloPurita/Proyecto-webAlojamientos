function mapToProducts(dataObjects) {
    return dataObjects.map(mapToProduct)
  }
  
  function mapToProduct(dataObject) {
    const { nombre, descripcion, precioBase } = dataObject
    const prod = new Producto(nombre, precioBase, descripcion)
    prod.id = dataObject.id
    return prod
  }

  // TOOD: Revisar esta funcion considerando que huesped es un objeto
  function mapToDataObject(reserva) {
    const { huesped, alojamiento, rangoFecha } = reserva
    return {
      huesped,
      alojamiento,
      rangoFecha
    }
  }
  
  function mapToDataObjects(productos) {
    return productos.map(mapToDataObject)
  }

export function mapToDTOReservaOutput(reserva) {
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

export function mapToDTOReservaInput(reserva) {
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