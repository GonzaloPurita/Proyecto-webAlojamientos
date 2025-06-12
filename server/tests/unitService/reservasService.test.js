import mongoose from "mongoose";
import { ReservaService } from "../../services/reservasService.js"
import { mapToDTO, toDTO, toUsuario, toAlojamiento, toReserva } from "../../funcionesMAP.js"
import { TipoDeUsuario } from "../../models/entities/enums/tipoDeUsuario.js"
import { CambioEstadoReserva } from "../../models/entities/reservas/cambioEstadoReserva.js"
import { usuarioModel } from "../../models/schemas/usuarioSchema.js"
import { alojamientoModel } from "../../models/schemas/alojamientoSchema.js" 
import { ReservaModel } from "../../models/schemas/reservaSchema.js"
import { FactoryNotificacion } from "../../models/entities/notificaciones/factoryNotificacion.js"
import { Ciudad} from "../../models/entities/lugares/ciudad.js"
import { Direccion } from "../../models/entities/lugares/direccion.js"
import { Pais } from "../../models/entities/lugares/pais.js"
import { Usuario} from "../../models/entities/usuario.js"
import { Reserva } from "../../models/entities/reservas/reserva.js"
import { Alojamiento } from "../../models/entities/alojamientos/alojamiento.js"
import { RangoFechas } from "../../models/entities/rangoFechas.js"
import { describe, expect, jest, test } from "@jest/globals"
import { EstadoReserva } from "../../models/entities/enums/estadoReserva.js";
import { Notificacion } from "../../models/entities/notificaciones/notificacion.js";

const mockReservasRepository = { findByPage: jest.fn(), countAll: jest.fn(), findById: jest.fn(), save: jest.fn(), deleteById: jest.fn() }
const mockUsuarioRepository = { findById: jest.fn() }
const mockAlojamientoRepository = { findById: jest.fn() }
const mockCambioEstadoReservaRepository = { save: jest.fn() }
const mockAlojamientoService = { agregarReserva: jest.fn() }
const mockNotificacionService = { create: jest.fn() }

const reservaService = new ReservaService({
  reservasRepository: mockReservasRepository,
  usuarioRepository: mockUsuarioRepository,
  alojamientoRepository: mockAlojamientoRepository,
  cambioEstadoReservaRepository: mockCambioEstadoReservaRepository,
  alojamientoService: mockAlojamientoService,
  notificacionService: mockNotificacionService,
})

const mockAnfitriones = [{
  _id: "664a1b2c3d4e5f6789099999",
  nombre: "Ricardo Fort",
  email: "ricardo.fort@email.com",
  tipo: TipoDeUsuario.ANFITRION,
  createdAt: new Date("2025-04-15T09:00:00Z"),
  updatedAt: new Date("2025-04-15T09:00:00Z")
}]

// Plantilla de Usuario (Huésped)
const mockHuespedes = [{
    _id: "664a1b2c3d4e5f6789011111",
    nombre: "Juan Pérez",
    email: "juan.perez@email.com",
    tipo: TipoDeUsuario.HUESPED, // O el valor correspondiente de tu enum TipoDeUsuario
    createdAt: new Date("2025-05-01T10:00:00Z"),
    updatedAt: new Date("2025-05-01T10:00:00Z")
    },
    {
      _id: "664a1b2c3d4e5f6789012222",
      nombre: "María López",
      email: "maria.lopez@email.com",
      tipo: TipoDeUsuario.HUESPED,
      createdAt: new Date("2025-05-02T09:30:00Z"),
      updatedAt: new Date("2025-05-02T09:30:00Z")
    }]

    // Plantilla de Alojamiento
    const mockAlojamientos = [{
    _id: "664a1b2c3d4e5f6789022222",
    anfitrion: mockAnfitriones[0], // ID de usuario anfitrión
    nombre: "Casa en la playa",
    descripcion: "Hermosa casa frente al mar",
    precioPorNoche: 100,
    moneda: "ARS", // O el valor correspondiente de tu enum Moneda
    horarioCheckIn: "14:00",
    horarioCheckOut: "11:00",
    direccion: {
        calle: "Av. Costanera",
        altura: 1234,
        ciudad: {
        nombre: "Mar del Plata",
        pais: {
            nombre: "Argentina"
        }
        },
        latitud: "-38.0055",
        longitud: "-57.5426"
    },
    cantHuespedes: 10,
    caracteristicas: ["WIFI", "PILETA"], // Valores válidos de tu enum Caracteristica
    fotos: [
        {
        descripcion: "Vista al mar",
        path: "foto1.jpg"
        }
    ],
    createdAt: new Date("2025-05-01T10:00:00Z"),
    updatedAt: new Date("2025-05-01T10:00:00Z"),
    estasDisponibleEn: jest.fn(() => true)
    }]

    // Plantilla de Reserva
    const mockReservas = [{
    _id: "682a49b21783e54a67a5925b",
    huespedReservador: mockHuespedes[0],
    alojamiento: mockAlojamientos[0],
    rangoFechas: {
        fechaInicio: new Date("2025-06-01T00:00:00Z"),
        fechaFin: new Date("2025-06-10T00:00:00Z")
    },
    cantHuespedes: 2,
    estado: "PENDIENTE",
    precioPorNoche: 100,
    fechaAlta: new Date("2025-05-18T12:00:00Z"),
    createdAt: new Date("2025-05-18T12:00:00Z"),
    updatedAt: new Date("2025-05-18T12:00:00Z")
    },
    {
    _id: "664a1b2c3d4e5f6789012345",
    huespedReservador: mockHuespedes[0],
    alojamiento: mockAlojamientos[0],
    rangoFechas: {
        fechaInicio: new Date("2025-06-11T00:00:00Z"),
        fechaFin: new Date("2025-06-30T00:00:00Z")
    },
    cantHuespedes: 5,
    estado: "PENDIENTE",
    precioPorNoche: 100,
    fechaAlta: new Date("2025-05-18T12:00:00Z"),
    createdAt: new Date("2025-05-18T12:00:00Z"),
    updatedAt: new Date("2025-05-18T12:00:00Z")
    }
    ]

    mockAlojamientos[0].reservas = [mockReservas[0], mockReservas[1]]

describe("Metodos ReservaService", () => {
    beforeEach(() => {
    jest.clearAllMocks()
  })

  test("devolver todas las reservas sin filtro", async () => {
    mockReservasRepository.findByPage.mockResolvedValue(mockReservas)
    mockReservasRepository.countAll.mockResolvedValue(1)

    const result = await reservaService.findAll({})

    expect(mockReservasRepository.findByPage).toHaveBeenCalledWith(1, 10, {})
    expect(mockReservasRepository.countAll).toHaveBeenCalled()
    expect(result.data).toEqual(mapToDTO(mockReservas))
    expect(result.page).toBe(1)
    expect(result.per_page).toBe(10)
    expect(result.total).toBe(1)
    expect(result.total_pages).toBe(1)
    
  })

  test("devolver reservas con paginado y filtros adicionales", async () => {
    const queryCantHuespedes = 3
    const reservasFiltradas = mockReservas.filter(r => r.cantHuespedes < queryCantHuespedes)
    mockReservasRepository.findByPage.mockResolvedValue(reservasFiltradas)
    mockReservasRepository.countAll.mockResolvedValue(reservasFiltradas.length)

    const pageNumber = 1
    const limitNumber = 5
    const queryParams = { page: pageNumber, limit: limitNumber, cantHuespedes: queryCantHuespedes }
    const { page, limit, ...filtros } = queryParams

    const result = await reservaService.findAll(queryParams)

    expect(mockReservasRepository.findByPage).toHaveBeenCalledWith(page, limit, filtros)
    expect(mockReservasRepository.countAll).toHaveBeenCalled()
    expect(result.data).toEqual(mapToDTO(reservasFiltradas))
    expect(result.page).toBe(page)
    expect(result.per_page).toBe(limit)
    expect(result.total).toBe(1)
    expect(result.total_pages).toBe(1)
  })

  test("devolver reserva con ID", async () => {
    const idBuscado = "664a1b2c3d4e5f6789012345"
    const reservasById = mockReservas.find(r => r._id == idBuscado)
    mockReservasRepository.findById.mockResolvedValue(reservasById)

    const result = await reservaService.findById(idBuscado)

    expect(mockReservasRepository.findById).toHaveBeenCalled()
    expect(result).toEqual(toDTO(reservasById))
  })

  test("crear reserva", async () => {
    const nuevaReserva = {
      huespedReservador: mockHuespedes[0]._id,
      alojamiento: mockAlojamientos[0]._id,
      rangoFechas: {
        fechaInicio: "2025-07-01T00:00:00Z",
        fechaFin: "2025-07-10T00:00:00Z"
      },
      cantHuespedes: 10,
      precioPorNoche: 100
    }

    const reservaModificada = {
      ...nuevaReserva,
      huespedReservador: mockHuespedes[0],
      alojamiento: mockAlojamientos[0]
    }

    const huespedDevuelto = toUsuario(mockHuespedes[0])
    const alojamientoDevuelto = toAlojamiento(mockAlojamientos[0])
    const reservaGuardada = toReserva(reservaModificada)
    
    mockUsuarioRepository.findById.mockResolvedValue(huespedDevuelto)
    mockAlojamientoRepository.findById.mockResolvedValue(alojamientoDevuelto)
    mockReservasRepository.save.mockResolvedValue(reservaGuardada)
    mockAlojamientoService.agregarReserva.mockResolvedValue(true)
    mockNotificacionService.create.mockResolvedValue(true)
    
    const result = await reservaService.create(nuevaReserva)

    expect(mockUsuarioRepository.findById).toHaveBeenCalled()
    expect(mockAlojamientoRepository.findById).toHaveBeenCalled()
    expect(mockReservasRepository.save).toHaveBeenCalled()
    expect(mockAlojamientoService.agregarReserva).toHaveBeenCalled()
    expect(mockNotificacionService.create).toHaveBeenCalled()
    expect(result).toEqual(toDTO(reservaGuardada))
  })

  test("crear reserva lanza error si la cantidad de huespedes es mayor a la capacidad del alojamiento", async () => {
    const nuevaReserva = {
      huespedReservador: mockHuespedes[0]._id,
      alojamiento: mockAlojamientos[0]._id,
      rangoFechas: {
        fechaInicio: "2025-07-01T00:00:00Z",
        fechaFin: "2025-07-10T00:00:00Z"
      },
      cantHuespedes: 20, // inválido
      precioPorNoche: 100
    };

    const huespedDevuelto = toUsuario(mockHuespedes[0]);
    const alojamientoDevuelto = toAlojamiento(mockAlojamientos[0]);

    mockUsuarioRepository.findById.mockResolvedValue(huespedDevuelto);
    mockAlojamientoRepository.findById.mockResolvedValue(alojamientoDevuelto);

    await expect(reservaService.create(nuevaReserva))
      .rejects
      .toThrow(`No pueden alojarse ${nuevaReserva.cantHuespedes} en el alojamiento`);
  });

  test("crear reserva lanza error la fecha seleccionada coincide con la de otra reserva en el mismo alojamiento", async () => {
    const nuevaReserva = {
      huespedReservador: mockHuespedes[0]._id,
      alojamiento: mockAlojamientos[0]._id,
      rangoFechas: {
        fechaInicio: "2025-06-02T00:00:00Z", // inválido
        fechaFin: "2025-07-10T00:00:00Z"
      },
      cantHuespedes: 2,
      precioPorNoche: 100
    };

    const rangoFechasMostrar = new RangoFechas(
      new Date(nuevaReserva.rangoFechas.fechaInicio),
      new Date(nuevaReserva.rangoFechas.fechaFin)
    )

    const huespedDevuelto = toUsuario(mockHuespedes[0]);
    const alojamientoDevuelto = toAlojamiento(mockAlojamientos[0]);
    alojamientoDevuelto.reservas = [toReserva(mockReservas[0]), toReserva(mockReservas[1])]

    mockUsuarioRepository.findById.mockResolvedValue(huespedDevuelto);
    mockAlojamientoRepository.findById.mockResolvedValue(alojamientoDevuelto);

    await expect(reservaService.create(nuevaReserva))
      .rejects
      .toThrow(`El alojamiento no está disponible en el rango de fechas: ${rangoFechasMostrar.fechaInicio} - ${rangoFechasMostrar.fechaFin}`);
  });

  test("actualizar reserva correctamente", async () => {
    const nuevaReserva = {
      huespedReservador: mockHuespedes[0]._id,
      alojamiento: mockAlojamientos[0]._id,
      rangoFechas: {
        fechaInicio: "2025-07-01T00:00:00Z",
        fechaFin: "2025-07-10T00:00:00Z"
      },
      cantHuespedes: 4,
      precioPorNoche: 100
    }

    const reservaModificada = {
      ...nuevaReserva,
      huespedReservador: mockHuespedes[0],
      alojamiento: mockAlojamientos[0]
    }

    const alojamiento = toAlojamiento(reservaModificada.alojamiento)
    const reservaOriginal = toReserva(mockReservas[0])

    mockReservasRepository.findById.mockResolvedValue(reservaOriginal)
    mockAlojamientoRepository.findById.mockResolvedValue(alojamiento)
    const reservaGuardada = toReserva(reservaModificada)
    mockReservasRepository.save.mockResolvedValue(reservaGuardada)

    const result = await reservaService.update(reservaOriginal._id, nuevaReserva)

    expect(mockReservasRepository.findById).toHaveBeenCalled()
    expect(mockAlojamientoRepository.findById).toHaveBeenCalled()
    expect(mockReservasRepository.save).toHaveBeenCalled()
    expect(result).toEqual(toDTO(reservaGuardada))
  });

  test("actualizar reserva lanza error si se modifica el precio por noche", async () => {
    const nuevaReserva = {
      huespedId: mockHuespedes[0]._id,
      alojamientoId: mockAlojamientos[0]._id,
      rangoFechas: {
        fechaInicio: "2025-07-01T00:00:00Z",
        fechaFin: "2025-07-10T00:00:00Z"
      },
      cantHuespedes: 4,
      precioPorNoche: 200
    }

    const reservaModificada = {
      ...nuevaReserva,
      huespedReservador: mockHuespedes[0],
      alojamiento: mockAlojamientos[0]
    }

    const alojamiento = toAlojamiento(reservaModificada.alojamiento)
    const reservaOriginal = toReserva(mockReservas[0])

    mockReservasRepository.findById.mockResolvedValue(reservaOriginal)
    mockAlojamientoRepository.findById.mockResolvedValue(alojamiento)
    const reservaGuardada = toReserva(reservaModificada)
    mockReservasRepository.save.mockResolvedValue(reservaGuardada)

    await expect(reservaService.update(reservaOriginal._id, nuevaReserva))
      .rejects
      .toThrow(`No es posible modificar el precio por noche`);
  });

  test("actualizar reserva lanza error si se modifica el ID del huesped", async () => {
    const nuevaReserva = {
      huespedId: mockHuespedes[1]._id,
      alojamientoId: mockAlojamientos[0]._id,
      rangoFechas: {
        fechaInicio: "2025-07-01T00:00:00Z",
        fechaFin: "2025-07-10T00:00:00Z"
      },
      cantHuespedes: 4,
      precioPorNoche: 100
    }

    const reservaModificada = {
      ...nuevaReserva,
      huespedReservador: mockHuespedes[1],
      alojamiento: mockAlojamientos[0]
    }

    const alojamiento = toAlojamiento(reservaModificada.alojamiento)
    const reservaOriginal = toReserva(mockReservas[0])

    mockReservasRepository.findById.mockResolvedValue(reservaOriginal)
    mockAlojamientoRepository.findById.mockResolvedValue(alojamiento)
    const reservaGuardada = toReserva(reservaModificada)
    mockReservasRepository.save.mockResolvedValue(reservaGuardada)

    await expect(reservaService.update(reservaOriginal._id, nuevaReserva))
      .rejects
      .toThrow(`No es posible modificar el huesped`);
  });

  test("cancelar reserva con ID", async () => {
    const idBuscado = "664a1b2c3d4e5f6789011111"
    const motivo = "problemas personales"
    const reservaACancelar = {
      huespedId: mockHuespedes[0]._id,
      alojamientoId: mockAlojamientos[0]._id,
      rangoFechas: {
        fechaInicio: new Date("2125-07-01"),
        fechaFin: new Date("2125-07-10")
      },
      estado: EstadoReserva.PENDIENTE,
      cantHuespedes: 4,
      precioPorNoche: 100,
      actualizarEstado:  jest.fn(function(estado) {
        this.estado = estado
      }),
      huespedReservador: mockHuespedes[0]
    }

    mockReservasRepository.findById.mockResolvedValue(reservaACancelar)
    reservaACancelar.alojamiento = mockAlojamientos[0]

    reservaACancelar.fechaAlta = new Date ()

    mockReservasRepository.save.mockResolvedValue(reservaACancelar)

    mockCambioEstadoReservaRepository.save.mockResolvedValue(
      new CambioEstadoReserva(
        new Date(),
        EstadoReserva.CANCELADA,
        reservaACancelar, 
        reservaACancelar.huespedReservador
      )
    )

    mockNotificacionService.create.mockResolvedValue(true, motivo)

    const result = await reservaService.updateCancelacion(idBuscado,motivo)
    expect(result).toEqual(toDTO(reservaACancelar))
  })

  test("confirmacion reserva con ID", async () => {
    const idBuscado = "664a1b2c3d4e5f6789011111"
    const motivo = "problemas personales"
    const reservaAConfirmar = {
      huespedId: mockHuespedes[0]._id,
      alojamientoId: mockAlojamientos[0]._id,
      rangoFechas: {
        fechaInicio: new Date("2125-07-01"),
        fechaFin: new Date("2125-07-10")
      },
      estado: EstadoReserva.PENDIENTE,
      cantHuespedes: 4,
      precioPorNoche: 100,
      actualizarEstado:  jest.fn(function(estado) {
        this.estado = estado
      }),
      huespedReservador: mockHuespedes[0]
    }

    reservaAConfirmar.fechaAlta = new Date ()
    mockReservasRepository.findById.mockResolvedValue(reservaAConfirmar)
    reservaAConfirmar.alojamiento = mockAlojamientos[0]

    mockReservasRepository.save.mockResolvedValue(reservaAConfirmar)

    mockCambioEstadoReservaRepository.save.mockResolvedValue(
      new CambioEstadoReserva(
        new Date(),
        EstadoReserva.CONFIRMADA,
        reservaAConfirmar, 
        reservaAConfirmar.huespedReservador
      )
    )
    mockNotificacionService.create.mockResolvedValue(true)

    const result = await reservaService.updateConfirmacion(idBuscado,motivo)

    expect(mockReservasRepository.findById).toHaveBeenCalled()
    expect(result).toEqual(toDTO(reservaAConfirmar))
  })

  test("rechazo reserva con ID", async () => {
    const idBuscado = "664a1b2c3d4e5f6789011111"
    const motivo = "problemas personales"
    const reservaARechazar = {
      huespedId: mockHuespedes[0]._id,
      alojamientoId: mockAlojamientos[0]._id,
      rangoFechas: {
        fechaInicio: new Date("2125-07-01"),
        fechaFin: new Date("2125-07-10")
      },
      estado: EstadoReserva.PENDIENTE,
      cantHuespedes: 4,
      precioPorNoche: 100,
      actualizarEstado:  jest.fn(function(estado) {
        this.estado = estado
      }),
      huespedReservador: mockHuespedes[0]
    }

    reservaARechazar.fechaAlta = new Date ()
    mockReservasRepository.findById.mockResolvedValue(reservaARechazar)
    reservaARechazar.alojamiento = mockAlojamientos[0]

    mockReservasRepository.save.mockResolvedValue(reservaARechazar)

    mockCambioEstadoReservaRepository.save.mockResolvedValue(
      new CambioEstadoReserva(
        new Date(),
        EstadoReserva.RECHAZADA,
        reservaARechazar, 
        reservaARechazar.huespedReservador
      )
    )
    mockNotificacionService.create.mockResolvedValue(true)

    const result = await reservaService.updateConfirmacion(idBuscado,motivo)

    expect(mockReservasRepository.findById).toHaveBeenCalled()
    expect(result).toEqual(toDTO(reservaARechazar))
  })
})

