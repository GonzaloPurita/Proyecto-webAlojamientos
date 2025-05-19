import { ConflictError } from "../errors/birbnbError.js";
import { TipoDeUsuario } from "../models/entities/enums/tipoDeUsuario.js";

export function validarReservaService({ huesped, alojamiento, nuevoRango, cantHuespedes }) {
    if (!huesped) {
      throw new ConflictError(`El huesped con id ${huesped._id} no existe`);
    }

    if (!alojamiento) {
      throw new ConflictError(`El alojamiento no existe`);
    }

    if(cantHuespedes <= 0) {
      throw new ConflictError('La cantidad de huespedes no puede ser menor a 1');
    }

    if(huesped.tipo != TipoDeUsuario.HUESPED) {
      throw new ConflictError('Solo los huespedes pueden realizar reservas');
    }

    if (!alojamiento.estasDisponibleEn(nuevoRango)) {
        throw new ConflictError(`El alojamiento no está disponible en el rango de fechas: ${nuevoRango.fechaInicio} - ${nuevoRango.fechaFin}`);
    }
    
    if (!alojamiento.puedenAlojarse(cantHuespedes)) {
      throw new ConflictError(`No pueden alojarse ${cantHuespedes} en el alojamiento`);
    }
}