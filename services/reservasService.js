import { RangoFechas } from "../models/entities/rangoFechas.js";
import { Reserva } from "../models/entities/reservas/reserva.js";
import { toDTO, mapToDTO, toReserva } from "../funcionesMAP.js";
import { ConflictError } from "../models/excepciones/conflictError.js";
import { EstadoReserva } from "../models/entities/enums/estadoReserva.js";
import { CambioEstadoReserva } from "../models/entities/reservas/cambioEstadoReserva.js";
import { TipoDeUsuario } from "../models/entities/enums/tipoDeUsuario.js";

export class ReservaService {
  constructor(reservasRepository, usuarioRepository, alojamientosRepository, cambioEstadoReservaRepository, alojamientosService, notificacionService) {
    this.reservasRepository = reservasRepository
    this.usuarioRepository = usuarioRepository
    this.alojamientosRepository = alojamientosRepository
    this.cambioEstadoReservaRepository = cambioEstadoReservaRepository
    this.alojamientosService = alojamientosService
    this.notificacionService = notificacionService
  }

  async findAll(reqQuery) { 
    const { page = 1, limit = 10, ...parametrosCriterios } = reqQuery  // el huespedId puede ser null o undefined, no hara ningun filtrado

    const pageNum = Math.max(Number(page), 1)
    const limitNum = Math.min(Math.max(Number(limit), 1), 100)

    let reservas = await this.reservasRepository.findByPage(pageNum, limitNum, parametrosCriterios)  // reservasRepository.findByPage devuelve una promesa
    //reservas = this.aplicarFiltrado(reservas, huespedId)
    //reservas = await Promise.all(reservas)

    const total = await this.reservasRepository.countAll()  // total de reservas en la base de datos
    const total_pages = Math.ceil(total / limitNum)  // total de paginas a mostrar
    
    const data = mapToDTO(reservas)
    return {  // retorno los datos paginados
      page: pageNum,
      per_page: limitNum,
      total: total,
      total_pages: total_pages,
      data: data,
    }
  }

  aplicarFiltrado(reservas, huespedId) {
    if(huespedId == null || huespedId == undefined) return reservas
    const reservasFiltradas = reservas.filter(reserva => {
      return reserva.huespedReservador.id == huespedId
    })
    return reservasFiltradas
  }

  async findById(id) {
    const reserva = await this.reservasRepository.findById(id);
    return toDTO(reserva);
  }

  async create(reserva) {  // reserva viene como DTO
    const { huespedId, alojamientoId, rangoFechas, cantHuespedes, precioPorNoche } = reserva;   
    
    if(cantHuespedes <= 0) {
      throw new ConflictError('La cantidad de huespedes no puede ser menor a 1');
    }
    
    const huesped = await this.usuarioRepository.findById(huespedId)
    
    if(huesped.tipo != TipoDeUsuario.HUESPED) {
      throw new ConflictError('Solo los huespedes pueden realizar reservas');
    }

    const alojamiento = await this.alojamientosRepository.findById(alojamientoId)
    
    // TODO: Funcion aparte desde aca
    const fechaInicio =  new Date(rangoFechas.fechaInicio);
    const fechaFin = new Date(rangoFechas.fechaFin);
    const nuevoRango = new RangoFechas(fechaInicio, fechaFin);

    if (alojamiento.precioPorNoche != precioPorNoche) {
      throw new ConflictError(`El precio por noche de la reserva: ${precioPorNoche} , no puede ser distinto al del alojamiento: ${alojamiento.precioPorNoche}`);
    }

    if (!alojamiento.estasDisponibleEn(nuevoRango)) {
        throw new ConflictError(`El alojamiento no está disponible en el rango de fechas: ${rangoFechas.fechaInicio} - ${rangoFechas.fechaFin}`);
    }
    
    if (!alojamiento.puedenAlojarse(cantHuespedes)) {
      throw new ConflictError(`No pueden alojarse ${cantHuespedes} en el alojamiento`);
    }

    const nuevaReserva = new Reserva(huesped, alojamiento, nuevoRango)
    nuevaReserva.estado = EstadoReserva.PENDIENTE
    nuevaReserva.cantHuespedes = cantHuespedes
    nuevaReserva.precioPorNoche = precioPorNoche
    nuevaReserva.fechaAlta = new Date();
    
    const reservaGuardada = await this.reservasRepository.save(nuevaReserva)
    await this.alojamientosService.agregarReserva(alojamiento.id,reservaGuardada)
    this.notificacionService.create(nuevaReserva, {tipoAccion: EstadoReserva.PENDIENTE})
    return toDTO(reservaGuardada)
  }

  async delete(id) {
    const deleted = await this.reservasRepository.deleteById(id);
    return deleted;
  }

  async update(id, reserva) {
    reserva.id = id; // Para que el save del repository diferencie entre PUT y POST (si es undefined)
    const reservaOriginal = await this.reservasRepository.findById(id);
    const alojamiento = await this.alojamientosRepository.findById(reserva.alojamientoId);

    if(reserva.precioPorNoche != reservaOriginal.precioPorNoche){
        throw new ConflictError(`No es posible modificar el precio por noche`);
    }

    if(reserva.huespedId != reservaOriginal.huespedReservador.id){
        throw new ConflictError(`No es posible modificar el huesped`);
    }
    
    if(reserva.alojamientoId != reservaOriginal.alojamiento.id){
        throw new ConflictError(`No es posible modificar el alojamiento`);
    }
    if(reserva.cantHuespedes != reservaOriginal.cantHuespedes){
      if (!alojamiento.puedenAlojarse(reserva.cantHuespedes)) {
        throw new ConflictError(`No pueden alojarse ${reserva.cantHuespedes} en el alojamiento`);  // TODO: esto se va a romper porque alojamiento es un documento de mongoose
      }
    }

  const rangoConsultado = new RangoFechas(new Date(reserva.rangoFechas.fechaInicio), new Date(reserva.rangoFechas.fechaFin))
  if(reserva.rangoFechas.fechaInicio != reservaOriginal.rangoFechas.fechaInicio || reserva.rangoFechas.fechaFin != reservaOriginal.rangoFechas.fechaFin){
    if (!alojamiento.estasDisponibleEn(rangoConsultado)) {
      throw new ConflictError(`No pueden alojarse en el rango de fechas ${reserva.rangoFechas.fechaInicio} - ${reserva.rangoFechas.fechaFin}`);
    }
    if (reserva.rangoFechas.fechaInicio > reserva.rangoFechas.fechaFin){
      throw new ConflictError(`Error de fechas, ultima fecha: ${reserva.rangoFechas.fechaFin} - primer fecha: ${reserva.rangoFechas.fechaInicio}`);
    }
  }

    const reservaActualizada = await this.reservasRepository.save(reserva);
    return toDTO(reservaActualizada);
  }
  
  async updateCancelacion(id, cuerpoCambioEstado) {
    const motivo = cuerpoCambioEstado.motivo
    const cuerpoNotificacion = {motivo: cuerpoCambioEstado.motivo, tipoAccion: EstadoReserva.CANCELADA}

    let reserva = await this.reservasRepository.findById(id);
    
    if (reserva.rangoFechas.fechaInicio < Date.now()) {
      throw new ConflictError(`Las cancelaciones debian realizarse antes de iniciar la reserva: ${reserva.rangoFechas.fechaInicio}`);
    }

    if (reserva.estado == EstadoReserva.CANCELADA) {
      throw new ConflictError(`La reserva ya ha sido cancelada`);
    }

    reserva.actualizarEstado(EstadoReserva.CANCELADA)
    const cambioEstado = new CambioEstadoReserva(
      new Date(),
      EstadoReserva.CANCELADA,
      reserva, 
      reserva.huespedReservador
    )
    if(motivo != null){
      cambioEstado.motivo = motivo
    }

    const reservaCancelada = await this.reservasRepository.save(reserva);
    const cambioEstadoCreado = await this.cambioEstadoReservaRepository.save(cambioEstado);
    this.notificacionService.create(reservaCancelada, cuerpoNotificacion)
    return toDTO(reservaCancelada);
  }

  async updateConfirmacion(id) {
    let reserva = await this.reservasRepository.findById(id);
    const cuerpoNotificacion = {motivo: null, tipoAccion: EstadoReserva.CONFIRMADA}

    if (reserva.estado == EstadoReserva.CONFIRMADA) {
      throw new ConflictError(`La reserva ya ha sido confirmada`);
    }

    reserva.actualizarEstado(EstadoReserva.CONFIRMADA)
    const cambioEstado = new CambioEstadoReserva(
      new Date(),
      EstadoReserva.CONFIRMADA,
      reserva, 
      reserva.huespedReservador
    )

    const reservaConfirmada = await this.reservasRepository.save(reserva);
    const cambioEstadoCreado = await this.cambioEstadoReservaRepository.save(cambioEstado);
    this.notificacionService.create(reservaConfirmada, cuerpoNotificacion)
    return toDTO(reservaConfirmada);
  }
  
  async updateRechazo(id, cuerpoCambioEstado) {
    const motivo = cuerpoCambioEstado.motivo
    let reserva = await this.reservasRepository.findById(id);
    const cuerpoNotificacion = {motivo: cuerpoCambioEstado.motivo, tipoAccion: 'rechazada'}

    if (reserva.estado == EstadoReserva.CANCELADA) {
      throw new ConflictError(`La reserva ya ha sido cancelada`);
    }

    reserva.actualizarEstado(EstadoReserva.CANCELADA)
    const cambioEstado = new CambioEstadoReserva(
      new Date(),
      EstadoReserva.CANCELADA,
      reserva, 
      reserva.huespedReservador
    )
    if(motivo != null){
      cambioEstado.motivo = motivo
    }

    const reservaCancelada = await this.reservasRepository.save(reserva);
    const cambioEstadoCreado = await this.cambioEstadoReservaRepository.save(cambioEstado);
    this.notificacionService.create(reservaCancelada, cuerpoNotificacion)
    return toDTO(reservaCancelada);
  }
}





  

  