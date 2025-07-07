import { RangoFechas } from "../models/entities/rangoFechas.js";
import { Reserva } from "../models/entities/reservas/reserva.js";
import { toDTO, mapToDTO } from "../funcionesMAP.js";
import { EstadoReserva } from "../models/entities/enums/estadoReserva.js";
import { CambioEstadoReserva } from "../models/entities/reservas/cambioEstadoReserva.js";
import { validarReservaService } from "../validadores/validadoresReserva.js";
import { TipoDeUsuario } from "../models/entities/enums/tipoDeUsuario.js";
import { BirBnBError, NotFoundError, ValidationError, ConflictError, CastError } from "../errors/birbnbError.js";
import { mongoose } from "mongoose";
import { FactoryNotificacion } from "../models/entities/notificaciones/factoryNotificacion.js"

export class ReservaService {
  constructor(constructorReservaService) {
    this.reservasRepository = constructorReservaService.reservasRepository
    this.usuarioRepository = constructorReservaService.usuarioRepository
    this.alojamientoRepository = constructorReservaService.alojamientoRepository
    this.cambioEstadoReservaRepository = constructorReservaService.cambioEstadoReservaRepository
    this.alojamientoService = constructorReservaService.alojamientoService
    this.notificacionService = constructorReservaService.notificacionService
  }

  async findAll(reqQuery) { 
    const { page = 1, limit = 10, ...parametrosCriterios } = reqQuery
    const pageNum = Math.max(Number(page), 1)
    const limitNum = Math.min(Math.max(Number(limit), 1), 100)

    let reservas = await this.reservasRepository.findByPage(pageNum, limitNum, parametrosCriterios) 
    reservas = reservas || []
    if(reservas.length == 0) {
      return null
    }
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

  async findById(id) {
    const reserva = await this.reservasRepository.findById(id);
    if(!reserva) {
      return null
    }
    validarEncontrado(reserva, "reserva", id)
    return toDTO(reserva);
  }

  async create(reserva) {
    const { huespedId, alojamientoId, rangoFechas, cantHuespedes } = reserva;   
    // Busqueda de los objetos necesarios
    // if(!mongoose.isValidObjectId(huespedId)) {
    //   throw new CastError(`¡El ID: ${huespedId} no es válido!`)
    // }

    // if(!mongoose.isValidObjectId(alojamientoId)) {
    //   throw new CastError(`¡El ID: ${alojamientoId} no es válido!`)
    // }

    const huesped = await this.usuarioRepository.findById(huespedId)
    validarEncontrado(huesped, "huesped", huespedId)
    
    const alojamiento = await this.alojamientoRepository.findById(alojamientoId)
    validarEncontrado(alojamiento, "alojamiento", alojamientoId)

    // Creacion de la fecha
    const nuevoRango = new RangoFechas(
      new Date(rangoFechas.fechaInicio), 
      new Date(rangoFechas.fechaFin)
    );

    // Validacion de los objetos
    validarCantHuespedesPositiva(cantHuespedes)
    validarTipo(huesped, "realizar reservas", TipoDeUsuario.HUESPED)
    validarDisponibilidad(alojamiento, nuevoRango)
    validarPuedenAlojarse(alojamiento, cantHuespedes)
    validarFechasCoherentes(nuevoRango)

    // Instanciacion de la reserva
    const nuevaReserva = this.instanciarNuevaReserva(huesped, alojamiento, nuevoRango, cantHuespedes, alojamiento.precioPorNoche)

    // Persistencia de la reserva
    const reservaGuardada = await this.reservasRepository.save(nuevaReserva)
    await this.alojamientoService.agregarReserva(alojamiento.id,reservaGuardada)

    // Aviso al anfitrion
    this.notificacionService.create(nuevaReserva, null)

    const factory = new FactoryNotificacion()
    const nuevaParaHuesped = factory.crearNotificacionParaHuesped(reserva)
    const notificacionParaHuesped = await this.notificacionService.notificacionRepository.save(nuevaParaHuesped)

     return toDTO(reservaGuardada)
  }

  async delete(id) {
    const deleted = await this.reservasRepository.deleteById(id);
    return deleted;
  }

  async update(id, reserva) {
    reserva.id = id; // Para que el save del repository diferencie entre PUT y POST (si es undefined)

    // Busqueda de los objetos necesarios
    const reservaOriginal = await this.reservasRepository.findById(id);
    validarEncontrado(reservaOriginal, "reserva", id)

    const alojamiento = await this.alojamientoRepository.findById(reserva.alojamientoId);
    validarEncontrado(alojamiento, "alojamiento", reserva.alojamientoId)

    const rangoConsultado = new RangoFechas(new Date(reserva.rangoFechas.fechaInicio), new Date(reserva.rangoFechas.fechaFin))

    // Validacion de los objetos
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
        throw new ConflictError(`No pueden alojarse ${reserva.cantHuespedes} en el alojamiento, la cantidad maxima es ${alojamiento.cantHuespedes}`);
      }
    }

    if(reserva.rangoFechas.fechaInicio != reservaOriginal.rangoFechas.fechaInicio || reserva.rangoFechas.fechaFin != reservaOriginal.rangoFechas.fechaFin){
      if (!alojamiento.estasDisponibleEn(rangoConsultado)) {
        throw new ConflictError(`El alojamiento no está disponible en el rango de fechas: ${reserva.rangoFechas.fechaInicio.split("T")[0]} - ${reserva.rangoFechas.fechaFin.split("T")[0]}`);
      }
      if (reserva.rangoFechas.fechaInicio > reserva.rangoFechas.fechaFin){
        throw new ConflictError(`Error de fechas, ultima fecha: ${reserva.rangoFechas.fechaFin.split("T")[0]} - primer fecha: ${reserva.rangoFechas.fechaInicio.split("T")[0]}`);
      }
    }

    // Actualizacion de la reserva
    reserva.estado = "pendiente"
    const reservaActualizada = await this.reservasRepository.save(reserva);
    return toDTO(reservaActualizada);
  }
  
  async updateCancelacion(id, motivo) {
    // Busqueda de los objetos necesarios
    let reserva = await this.reservasRepository.findById(id);
    
    // Validacion de los objetos
    if (reserva.rangoFechas.fechaInicio < Date.now()) {
      throw new ConflictError(`Las cancelaciones debian realizarse antes de iniciar la reserva: ${reserva.rangoFechas.fechaInicio}`);
    }

    if (reserva.estado == EstadoReserva.CANCELADA) {
      throw new ConflictError(`La reserva ya ha sido cancelada`);
    }
    
    if (reserva.estado == EstadoReserva.CANCELADA || reserva.estado == EstadoReserva.RECHAZADA) {
      throw new ConflictError(`La reserva ya ha sido ${reserva.estado}`);
    }

    // Actualizacion de la reserva
    reserva.actualizarEstado(EstadoReserva.CANCELADA)

    // Instanciacion del cambio de estado
    const cambioEstado = new CambioEstadoReserva(
      new Date(),
      EstadoReserva.CANCELADA,
      reserva, 
      reserva.huespedReservador
    )
    if(motivo != null){
      cambioEstado.motivo = motivo
    }

    // Persistencia de la reserva
    const reservaCancelada = await this.reservasRepository.save(reserva);

    // Persistencia del cambio de estado
    const cambioEstadoCreado = await this.cambioEstadoReservaRepository.save(cambioEstado);

    // Persistencia de la notificacion
    //TODO: aca hay que cambiar el create por update
    this.notificacionService.create(reservaCancelada, motivo)
    return toDTO(reservaCancelada);
  }

  async updateConfirmacion(id) {
    // Busqueda de los objetos necesarios
    let reserva = await this.reservasRepository.findById(id);
    validarEncontrado(reserva, "reserva", id)

    if (reserva.estado == EstadoReserva.CONFIRMADA) {
      throw new ConflictError(`La reserva ya ha sido confirmada`);
    }

    if (reserva.estado == EstadoReserva.CANCELADA || reserva.estado == EstadoReserva.RECHAZADA) {
      throw new ConflictError(`La reserva ya ha sido ${reserva.estado}`);
    }

    // Actualizacion de la reserva
    reserva.actualizarEstado(EstadoReserva.CONFIRMADA)

    // Instanciacion del cambio de estado
    const cambioEstado = new CambioEstadoReserva(
      new Date(),
      EstadoReserva.CONFIRMADA,
      reserva, 
      reserva.huespedReservador
    )

    // Persistencia de la reserva
    const reservaConfirmada = await this.reservasRepository.save(reserva);

    // Persistencia del cambio de estado
    const cambioEstadoCreado = await this.cambioEstadoReservaRepository.save(cambioEstado);

    // Persistencia de la notificacion
    //TODO: aca hay que cambiar el create por update
    this.notificacionService.create(reservaConfirmada, null)
    return toDTO(reservaConfirmada);
  }
  
  async updateRechazo(id, motivo) {
    // Busqueda de los objetos necesarios
    let reserva = await this.reservasRepository.findById(id);
    validarEncontrado(reserva, "reserva", id)

    if (reserva.estado == EstadoReserva.CANCELADA) {
      throw new ConflictError(`La reserva ya ha sido cancelada`);
    }

    if (reserva.estado == EstadoReserva.RECHAZADA) {
      throw new ConflictError(`La reserva ya ha sido rechazada`);
    }

    // Actualizacion de la reserva
    reserva.actualizarEstado(EstadoReserva.RECHAZADA)
    
    // Instanciacion del cambio de estado
    const cambioEstado = new CambioEstadoReserva(
      new Date(),
      EstadoReserva.RECHAZADA,
      reserva, 
      reserva.huespedReservador
    )
    if(motivo != null){
      cambioEstado.motivo = motivo
    }

    // Persistencia de la reserva
    const reservaCancelada = await this.reservasRepository.save(reserva);

    // Persistencia del cambio de estado
    const cambioEstadoCreado = await this.cambioEstadoReservaRepository.save(cambioEstado);
    
    // Persistencia de la notificacion
    this.notificacionService.create(reservaCancelada, motivo)
    return toDTO(reservaCancelada);
  }

  instanciarNuevaReserva(huesped, alojamiento, nuevoRango, cantHuespedes, precioPorNoche) {
    const reserva = new Reserva(huesped, alojamiento, nuevoRango)
    reserva.estado = EstadoReserva.PENDIENTE
    reserva.cantHuespedes = cantHuespedes
    reserva.precioPorNoche = precioPorNoche
    reserva.fechaAlta = new Date();
    return reserva
  }
}

function validarEncontrado(objeto, nombreObjeto, id) {
  if (!objeto) {
    throw new NotFoundError(`No se encontró ${nombreObjeto} con id ${id}`)
  }
}

function validarCantHuespedesPositiva(cantHuespedes) {
  if(cantHuespedes <= 0){
    throw new ValidationError("La cantidad de huespedes no puede ser menor a 1")
  }
}

function validarTipo(usuario, accion, tipo) {
  if(usuario.tipo != tipo){
    throw new ValidationError(`Solo un ${tipo} puede ${accion}`)
  }
}

function validarDisponibilidad(alojamiento, nuevoRango) {
  if(!alojamiento.estasDisponibleEn(nuevoRango)){
    throw new ValidationError(`El alojamiento no está disponible en el rango de fechas: ${nuevoRango.fechaInicio} - ${nuevoRango.fechaFin}`);
  }
}

function validarPuedenAlojarse(alojamiento, cantHuespedes) {
  if(!alojamiento.puedenAlojarse(cantHuespedes)){
    throw new ValidationError(`No pueden alojarse ${cantHuespedes} en el alojamiento`)
  }
}

function validarFechasCoherentes(nuevoRango) {
  if(nuevoRango.fechaInicio > nuevoRango.fechaFin){
    throw new ValidationError(`Error de fechas, ultima fecha: ${nuevoRango.fechaFin} - primer fecha: ${nuevoRango.fechaInicio}`);
  }
}