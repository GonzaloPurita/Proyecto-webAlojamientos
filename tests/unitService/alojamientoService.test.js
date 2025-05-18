import { AlojamientoalojamientoServiceTest } from "../alojamientoServicesTestalojamientoServiceTest/alojamientoalojamientoServiceTest.js"
import { NotFoundError, ValidationError, CastError } from "../errors/birbnbError.js"
import { AlojamientoFactory } from "../models/entities/alojamientos/alojamientoFactory.js"
import mongoose from "mongoose"

jest.mock("../models/entities/alojamientos/alojamientoFactory.js")

describe("AlojamientoalojamientoServiceTest", () => {
    let alojamientoRepositoryMockeado, usuarioRepositoryMockeado, alojamientoServiceTest

    beforeEach(() => {
        alojamientoRepositoryMockeado = {
            findAll: jest.fn().mockResolvedValue([
    {"anfitrion": "6824ce095d4cace707265ab4",
    "nombre": "Cabaña en el Bosque",
    "descripcion": "Acogedora cabaña rodeada de naturaleza, perfecta para desconectarse.",
    "precioPorNoche": 150,
    "moneda": "dolar",
    "horarioCheckIn": "14:00",
    "horarioCheckOut": "11:00",
    "direccion": {
        "calle": "Camino del Lago",
        "altura": "1234",
        "ciudad": {
            "nombre": "Villa La Angostura",
            "pais": {
                "nombre": "Argentina"
            }
        },
        "latitud": "-40.7627",
        "longitud": "-71.6453"
    },
    "cantHuespedes": 4,
    "caracteristicas": ["wifi", "piscina"],
    "fotos": [
        {
            "descripcion": "Vista exterior de la cabaña",
            "path": "/uploads/cabanas/cabana-1.jpg"
        },
        {
            "descripcion": "Interior con chimenea",
            "path": "/uploads/cabanas/cabana-2.jpg"
        }
    ]
}
            ]),
            countAll: jest.fn(),
            findById: jest.fn(),
            save: jest.fn()
        }

        usuarioRepositoryMockeado = {
            findById: jest.fn()
        }

        alojamientoServiceTest = new Alojamientoalojamiento(alojamientoRepositoryMockeado, usuarioRepositoryMockeado)
    })

    describe("findAll", () => {
        it("debería devolver alojamientos paginados", async () => {
            const mockIdsAlojamientos = [{ id: "1" }, { id: "2" }]
            alojamientoRepositoryMockeado.findAll.mockResolvedValue(mockIdsAlojamientos)
            alojamientoRepositoryMockeado.countAll.mockResolvedValue(10)

            const result = await alojamientoServiceTest.findAll({ page: 1, limit: 2 })

            expect(result).toEqual({
                pagina: 1,
                total_de_paginas: 5,
                alojamientos_por_pagina: 2,
                datos: mockAlojamientos.map(a => alojamientoServiceTest.toDTO(a))
            })
        })
    })

    describe("findById", () => {
        it("debería lanzar CastError si el ID no es válido", async () => {
            await expect(alojamientoServiceTest.findById("invalid-id")).rejects.toThrow(CastError)
        })

        it("debería lanzar NotFoundError si el alojamiento no existe", async () => {
            const id = new mongoose.Types.ObjectId().toString()
            alojamientoRepositoryMockeado.findById.mockResolvedValue(null)

            await expect(alojamientoServiceTest.findById(id)).rejects.toThrow(NotFoundError)
        })

        it("debería devolver el DTO del alojamiento si existe", async () => {
            const alojamiento = { id: "1" }
            alojamientoRepositoryMockeado.findById.mockResolvedValue(alojamiento)

            const result = await alojamientoServiceTest.findById("507f1f77bcf86cd799439011")

            expect(result).toEqual(alojamientoServiceTest.toDTO(alojamiento))
        })
    })

    describe("create", () => {
        it("debería lanzar ValidationError si falta el anfitrión", async () => {
            await expect(alojamientoServiceTest.create({ nombre: "Casa" })).rejects.toThrow(ValidationError)
        })

        it("debería crear y guardar un alojamiento correctamente", async () => {
            const mockAnfitrion = { id: "anfitrion1" }
            const mockDTO = { id: "aloj1" }
            const mockAlojamientoCreado = { id: "aloj1" }

            usuarioRepositoryMockeado.findById.mockResolvedValue(mockAnfitrion)
            AlojamientoFactory.mockImplementation(() => ({
                crear: () => mockAlojamientoCreado
            }))
            alojamientoRepositoryMockeado.save.mockResolvedValue(mockAlojamientoCreado)

            const result = await alojamientoServiceTest.create({ anfitrion: "anfitrion1", nombre: "Casa" })

            expect(usuarioRepositoryMockeado.findById).toHaveBeenCalledWith("anfitrion1")
            expect(alojamientoRepositoryMockeado.save).toHaveBeenCalledWith(mockAlojamientoCreado)
            expect(result).toEqual(alojamientoServiceTest.toDTO(mockAlojamientoCreado))
        })
    })

    describe("obtenerAlojamientosPaginados", () => {
        it("debería devolver DTOs de los alojamientos con paginación", async () => {
            const mockAlojamientos = [{ id: "1" }, { id: "2" }]
            alojamientoRepositoryMockeado.findAll.mockResolvedValue(mockAlojamientos)
            alojamientoRepositoryMockeado.countAll.mockResolvedValue(10)

            const result = await alojamientoServiceTest.obtenerAlojamientosPaginados(1, 2, {})

            expect(result).toEqual({
                pagina: 1,
                total_de_paginas: 5,
                alojamientos_por_pagina: 2,
                datos: mockAlojamientos.map(a => alojamientoServiceTest.toDTO(a))
            })
        })
    })

    describe("agregarReserva", () => {
        it("debería lanzar NotFoundError si el alojamiento no existe", async () => {
            alojamientoRepositoryMockeado.findById.mockResolvedValue(null)
            await expect(alojamientoServiceTest.agregarReserva("id123", {})).rejects.toThrow(NotFoundError)
        })

        it("debería agregar una reserva y guardar el alojamiento", async () => {
            const mockAlojamiento = {
                agregarReserva: jest.fn()
            }
            alojamientoRepositoryMockeado.findById.mockResolvedValue(mockAlojamiento)

            await alojamientoServiceTest.agregarReserva("id123", { fecha: "2025-01-01" })

            expect(mockAlojamiento.agregarReserva).toHaveBeenCalledWith({ fecha: "2025-01-01" })
            expect(alojamientoRepositoryMockeado.save).toHaveBeenCalledWith(mockAlojamiento)
        })
    })
})
