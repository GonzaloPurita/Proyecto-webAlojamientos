import { ReservaService } from "../../services/reservasService.js"
import { mapToDTO } from "../../funcionesMAP.js"
import { describe, expect, jest, test } from "@jest/globals"

// jest.mock("../../funcionesMAP.js", () => ({
//   mapToDTO: jest.fn((reservas) => reservas.map(reserva => ({
//     id: reserva._id,
//     huesped: {
//       nombre: reserva.huespedReservador.nombre,
//       email: reserva.huespedReservador.email,
//       tipo: reserva.huespedReservador.tipo,
//     },
//     alojamiento: reserva.alojamiento._id,
//     rangoFechas: {
//       fechaInicio: reserva.rangoFechas.fechaInicio.toISOString(),
//       fechaFin: reserva.rangoFechas.fechaFin.toISOString(),
//     },
//     cantHuespedes: reserva.cantHuespedes,
//     estado: reserva.estado,
//     precioPorNoche: reserva.precioPorNoche,
//     fechaAlta: reserva.fechaAlta.toISOString()
//   })))
// }))

const mockReservasRepository = { findByPage: jest.fn(), countAll: jest.fn()}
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

// Plantilla de Usuario (Huésped)
const mockHuespedes = [{
    _id: "664a1b2c3d4e5f6789011111",
    nombre: "Juan Pérez",
    email: "juan.perez@email.com",
    tipo: "HUESPED", // O el valor correspondiente de tu enum TipoDeUsuario
    createdAt: new Date("2025-05-01T10:00:00Z"),
    updatedAt: new Date("2025-05-01T10:00:00Z")
    }]

    // Plantilla de Alojamiento
    const mockAlojamientos = [{
    _id: "664a1b2c3d4e5f6789022222",
    anfitrion: "664a1b2c3d4e5f6789033333", // ID de usuario anfitrión
    nombre: "Casa en la playa",
    descripcion: "Hermosa casa frente al mar",
    precioPorNoche: 100,
    moneda: "ARS", // O el valor correspondiente de tu enum Moneda
    horarioCheckIn: "14:00",
    horarioCheckOut: "11:00",
    direccion: {
        calle: "Av. Costanera",
        altura: "1234",
        ciudad: {
        nombre: "Mar del Plata",
        pais: {
            nombre: "Argentina"
        }
        },
        latitud: "-38.0055",
        longitud: "-57.5426"
    },
    cantHuespedes: 4,
    caracteristicas: ["WIFI", "PILETA"], // Valores válidos de tu enum Caracteristica
    reservas: ["664a1b2c3d4e5f6789012345"],
    fotos: [
        {
        descripcion: "Vista al mar",
        path: "foto1.jpg"
        }
    ],
    createdAt: new Date("2025-05-01T10:00:00Z"),
    updatedAt: new Date("2025-05-01T10:00:00Z")
    }]

    // Plantilla de Reserva
    const mockReservas = [{
    _id: "664a1b2c3d4e5f6789012345",
    huespedReservador: mockHuespedes[0],
    alojamiento: mockAlojamientos[0],
    rangoFechas: {
        fechaInicio: new Date("2025-06-01"),
        fechaFin: new Date("2025-06-10")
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
        fechaInicio: new Date("2025-06-01"),
        fechaFin: new Date("2025-06-10")
    },
    cantHuespedes: 5,
    estado: "PENDIENTE",
    precioPorNoche: 100,
    fechaAlta: new Date("2025-05-18T12:00:00Z"),
    createdAt: new Date("2025-05-18T12:00:00Z"),
    updatedAt: new Date("2025-05-18T12:00:00Z")
    }
    ]

describe("Metodo findAll() ReservaService", () => {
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
    const queryParams = { page: pageNumber, limit: limitNumber, cantLT: queryCantHuespedes }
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

    // async findById(id) {
    //     const reserva = await this.reservasRepository.findById(id);
    //     return toDTO(reserva);
    // }
    test("devolver reserva con ID", async () => {
    const queryCantHuespedes = 3
    const reservasFiltradas = mockReservas.filter(r => r.cantHuespedes < queryCantHuespedes)
    mockReservasRepository.findByPage.mockResolvedValue(reservasFiltradas)
    mockReservasRepository.countAll.mockResolvedValue(reservasFiltradas.length)

    const pageNumber = 1
    const limitNumber = 5
    const queryParams = { page: pageNumber, limit: limitNumber, cantLT: queryCantHuespedes }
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
})

