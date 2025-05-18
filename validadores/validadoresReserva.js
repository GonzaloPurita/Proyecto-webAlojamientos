import { ConflictError } from "../errors/birbnbError.js";
import { TipoDeUsuario } from "../models/entities/enums/tipoDeUsuario.js";

export function validarReservaService({ huesped, alojamiento, nuevoRango, cantHuespedes, precioPorNoche }) {
    if (!huesped) {
      throw new ConflictError(`El huesped con id ${huesped._id} no existe`);
    }

    if (!alojamiento) {
      throw new ConflictError(`El alojamiento con id ${alojamiento._id} no existe`);
    }

    if(cantHuespedes <= 0) {
      throw new ConflictError('La cantidad de huespedes no puede ser menor a 1');
    }

    if(huesped.tipo != TipoDeUsuario.HUESPED) {
      throw new ConflictError('Solo los huespedes pueden realizar reservas');
    }
    
    if (alojamiento.precioPorNoche != precioPorNoche) {
      throw new ConflictError(`El precio por noche de la reserva: ${precioPorNoche} , no puede ser distinto al del alojamiento: ${alojamiento.precioPorNoche}`);
    }

    if (!alojamiento.estasDisponibleEn(nuevoRango)) {
        throw new ConflictError(`El alojamiento no está disponible en el rango de fechas: ${rangoFechas.fechaInicio} - ${rangoFechas.fechaFin}`);
    }
    
    if (!alojamiento.puedenAlojarse(cantHuespedes)) {
      throw new ConflictError(`No pueden alojarse ${cantHuespedes} en el alojamiento`);
    }
}