import { AlojamientoService } from "../../services/alojamientoService.js" 
import { expect, jest, test } from "@jest/globals"
import { ConflictError } from "../../errors/birbnbError.js"
 
const alojamientoPrueba1 = 
{
    "id": "682a49b21783e54a67a59257",
    "anfitrion": {
        "_id": "682a48c11783e54a67a59253",
        "__v": 0,
        "email": "facundo@gmail.com",
        "nombre": "facundo",
        "tipo": "anfitrion"
    },
    "nombre": "casa de facu",
    "descripcion": "Acogedora cabaña rodeada de naturaleza, perfecta para desconectarse.",
    "precioPorNoche": 300,
    "moneda": "dolar",
    "horarioCheckIn": "14:00",
    "horarioCheckOut": "11:00",
    "direccion": {
        "calle": "Balcarce",
        "altura": "1234",
        "ciudad": {
            "nombre": "Marcos Paz",
            "pais": {
                "nombre": "Argentina",
                "_id": "682a49b21783e54a67a5925a"
            },
            "_id": "682a49b21783e54a67a59259"
        },
        "_id": "682a49b21783e54a67a59258"
    },
    "cantHuespedes": 4,
    "caracteristicas": [
        "wifi",
        "mascotas permitidas"
    ],
    "reservas": [],
    "fotos": [
        {
            "descripcion": "foto de leo",
            "path": "/uploads/cabanas/cabana-1.jpg",
            "_id": "682a49b21783e54a67a5925b"
        },
        {
            "descripcion": "Interior con chimenea",
            "path": "/uploads/cabanas/cabana-2.jpg",
            "_id": "682a49b21783e54a67a5925c"
        }
    ]
}

const alojamientoPrueba2 = 
{
    "id": "682a468ddebb4ee7b58ffadb",
    "anfitrion": {
        "_id": "682a48c11783e54a67a59253",
        "__v": 0,
        "email": "facundo@gmail.com",
        "nombre": "facundo",
        "tipo": "anfitrion"
    },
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
                "nombre": "Argentina",
                "_id": "682a501cf70551b2f9498b9a"
            },
            "_id": "682a501cf70551b2f9498b9b"
        },
        "latitud": "-40.7627",
        "longitud": "-71.6453",
        "_id": "682a501cf70551b2f9498b9c"
    },
    "cantHuespedes": 4,
    "caracteristicas": [
        "wifi",
        "piscina"
    ],
    "reservas": [
        {
            "_id": "682a501bf70551b2f9498b8e",
            "huespedReservador": "682a4b311783e54a67a5926c",
            "alojamiento": "682a468ddebb4ee7b58ffadb",
            "rangoFechas": {
                "fechaInicio": "2025-05-03T10:00:00.000Z",
                "fechaFin": "2025-06-03T10:00:00.000Z",
                "_id": "682a501bf70551b2f9498b8f"
            },
            "cantHuespedes": 3,
            "estado": "pendiente",
            "precioPorNoche": 150,
            "fechaAlta": "2025-05-18T21:24:43.986Z",
            "createdAt": "2025-05-18T21:24:43.994Z",
            "updatedAt": "2025-05-18T21:24:43.994Z",
            "__v": 0
        }
    ],
    "fotos": [
        {
            "descripcion": "Vista exterior de la cabaña",
            "path": "/uploads/cabanas/cabana-1.jpg",
            "_id": "682a501cf70551b2f9498b9d"
        },
        {
            "descripcion": "Interior con chimenea",
            "path": "/uploads/cabanas/cabana-2.jpg",
            "_id": "682a501cf70551b2f9498b9e"
        }
    ]
}

const alojamientosUnoYDosPaginados = 
{
    "pagina": 1,
    "total_de_paginas": 1,
    "alojamientos_por_pagina": 20,
    "datos": [
        {
    "id": "682a468ddebb4ee7b58ffadb",
    "anfitrion": {
        "_id": "682a48c11783e54a67a59253",
        "__v": 0,
        "email": "facundo@gmail.com",
        "nombre": "facundo",
        "tipo": "anfitrion"
    },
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
                "nombre": "Argentina",
                "_id": "682a501cf70551b2f9498b9a"
            },
            "_id": "682a501cf70551b2f9498b9b"
        },
        "latitud": "-40.7627",
        "longitud": "-71.6453",
        "_id": "682a501cf70551b2f9498b9c"
    },
    "cantHuespedes": 4,
    "caracteristicas": [
        "wifi",
        "piscina"
    ],
    "reservas": [
        {
            "_id": "682a501bf70551b2f9498b8e",
            "huespedReservador": "682a4b311783e54a67a5926c",
            "alojamiento": "682a468ddebb4ee7b58ffadb",
            "rangoFechas": {
                "fechaInicio": "2025-05-03T10:00:00.000Z",
                "fechaFin": "2025-06-03T10:00:00.000Z",
                "_id": "682a501bf70551b2f9498b8f"
            },
            "cantHuespedes": 3,
            "estado": "pendiente",
            "precioPorNoche": 150,
            "fechaAlta": "2025-05-18T21:24:43.986Z",
            "createdAt": "2025-05-18T21:24:43.994Z",
            "updatedAt": "2025-05-18T21:24:43.994Z",
            "__v": 0
        }
    ],
    "fotos": [
        {
            "descripcion": "Vista exterior de la cabaña",
            "path": "/uploads/cabanas/cabana-1.jpg",
            "_id": "682a501cf70551b2f9498b9d"
        },
        {
            "descripcion": "Interior con chimenea",
            "path": "/uploads/cabanas/cabana-2.jpg",
            "_id": "682a501cf70551b2f9498b9e"
        }
    ]
},
        {
    "id": "682a49b21783e54a67a59257",
    "anfitrion": {
        "_id": "682a48c11783e54a67a59253",
        "__v": 0,
        "email": "facundo@gmail.com",
        "nombre": "facundo",
        "tipo": "anfitrion"
    },
    "nombre": "casa de facu",
    "descripcion": "Acogedora cabaña rodeada de naturaleza, perfecta para desconectarse.",
    "precioPorNoche": 300,
    "moneda": "dolar",
    "horarioCheckIn": "14:00",
    "horarioCheckOut": "11:00",
    "direccion": {
        "calle": "Balcarce",
        "altura": "1234",
        "ciudad": {
            "nombre": "Marcos Paz",
            "pais": {
                "nombre": "Argentina",
                "_id": "682a49b21783e54a67a5925a"
            },
            "_id": "682a49b21783e54a67a59259"
        },
        "_id": "682a49b21783e54a67a59258"
    },
    "cantHuespedes": 4,
    "caracteristicas": [
        "wifi",
        "mascotas permitidas"
    ],
    "reservas": [],
    "fotos": [
        {
            "descripcion": "foto de leo",
            "path": "/uploads/cabanas/cabana-1.jpg",
            "_id": "682a49b21783e54a67a5925b"
        },
        {
            "descripcion": "Interior con chimenea",
            "path": "/uploads/cabanas/cabana-2.jpg",
            "_id": "682a49b21783e54a67a5925c"
        }
    ]}
]}

const anfitrionFacu =
{   "_id" : "682a49b21783e54a67a5925b",
    "nombre" : "facu",
    "email" : "facundo@gmail.com",
    "tipo" : "anfitrion"
}

const huespedmati = 
{   "_id" : "682a49b21783e54a67a5925b",
    "nombre" : "mati",
    "email" : "mati@gmail.com",
    "tipo" : "huesped"
}

const alojamientoRequestAnfitrion =
{
    "anfitrion": "682a49b21783e54a67a5925b",
    "nombre": "casa de leo",
    "descripcion": "Acogedora cabaña rodeada de naturaleza, perfecta para desconectarse.",
    "precioPorNoche": 200,
    "moneda": "dolar",
    "horarioCheckIn": "14:00",
    "horarioCheckOut": "11:00",
    "direccion": {
        "calle": "Mitre",
        "altura": "1299",
        "ciudad": {
            "nombre": "Villa",
            "pais": {
                "nombre": "Bolivia"
            }
        },
        "latitud": "-40.7627",
        "longitud": "-71.6453"
    },
    "cantHuespedes": 4,
    "caracteristicas": ["piscina", "estacionamiento"],
    "fotos": [
        {
            "descripcion": "foto de leo",
            "path": "/uploads/cabanas/cabana-1.jpg"
        },
        {
            "descripcion": "Interior con chimenea",
            "path": "/uploads/cabanas/cabana-2.jpg"
        }
    ]
}

const alojamientoEsperado =
{
    "id": "682a7b6f8b7c48596a76edd5",
    "anfitrion": {
           "_id" : "12345",
            "nombre" : "facu",
            "email" : "facundo@gmail.com",
            "tipo" : "anfitrion"
    },
    "nombre": "casa de leo",
    "descripcion": "Acogedora cabaña rodeada de naturaleza, perfecta para desconectarse.",
    "precioPorNoche": 200,
    "moneda": "dolar",
    "horarioCheckIn": "14:00",
    "horarioCheckOut": "11:00",
    "direccion": {
        "calle": "Mitre",
        "altura": "1299",
        "ciudad": {
            "nombre": "Villa",
            "pais": {
                "nombre": "Bolivia"
            }
        },
        "latitud": "-40.7627",
        "longitud": "-71.6453"
    },
    "cantHuespedes": 4,
    "caracteristicas": ["piscina", "estacionamiento"],
    "fotos": [
        {
            "descripcion": "foto de leo",
            "path": "/uploads/cabanas/cabana-1.jpg"
        },
        {
            "descripcion": "Interior con chimenea",
            "path": "/uploads/cabanas/cabana-2.jpg"
        }
    ]

}

const alojamientoRequestPrecioNegativo =
{
    "id": "682a7b6f8b7c48596a76edd5",
    "anfitrion": "682a49b21783e54a67a5925b",
    "nombre": "casa de leo",
    "descripcion": "Acogedora cabaña rodeada de naturaleza, perfecta para desconectarse.",
    "precioPorNoche": -200,
    "moneda": "dolar",
    "horarioCheckIn": "14:00",
    "horarioCheckOut": "11:00",
    "direccion": {
        "calle": "Mitre",
        "altura": "1299",
        "ciudad": {
            "nombre": "Villa",
            "pais": {
                "nombre": "Bolivia"
            }
        },
        "latitud": "-40.7627",
        "longitud": "-71.6453"
    },
    "cantHuespedes": 4,
    "caracteristicas": ["piscina", "estacionamiento"],
    "fotos": [
        {
            "descripcion": "foto de leo",
            "path": "/uploads/cabanas/cabana-1.jpg"
        },
        {
            "descripcion": "Interior con chimenea",
            "path": "/uploads/cabanas/cabana-2.jpg"
        }
    ]

}

const alojamientoConReserva = 
{
    agregarReserva: jest.fn(function(reserva) {
        this.reservas.push(reserva)
    }),
    "id": "682a468ddebb4ee7b58ffadb",
    "anfitrion": {
        "_id": "682a48c11783e54a67a59253",
        "__v": 0,
        "email": "facundo@gmail.com",
        "nombre": "facundo",
        "tipo": "anfitrion"
    },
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
                "nombre": "Argentina",
                "_id": "682a501cf70551b2f9498b9a"
            },
            "_id": "682a501cf70551b2f9498b9b"
        },
        "latitud": "-40.7627",
        "longitud": "-71.6453",
        "_id": "682a501cf70551b2f9498b9c"
    },
    "cantHuespedes": 4,
    "caracteristicas": [
        "wifi",
        "piscina"
    ],
    "reservas": [
        {
            "_id": "682a501bf70551b2f9498b8e",
            "huespedReservador": "682a4b311783e54a67a5926c",
            "alojamiento": "682a468ddebb4ee7b58ffadb",
            "rangoFechas": {
                "fechaInicio": "2025-05-03T10:00:00.000Z",
                "fechaFin": "2025-06-03T10:00:00.000Z",
                "_id": "682a501bf70551b2f9498b8f"
            },
            "cantHuespedes": 3,
            "estado": "pendiente",
            "precioPorNoche": 150,
            "fechaAlta": "2025-05-18T21:24:43.986Z",
            "createdAt": "2025-05-18T21:24:43.994Z",
            "updatedAt": "2025-05-18T21:24:43.994Z",
            "__v": 0
        }
    ],
    "fotos": [
        {
            "descripcion": "Vista exterior de la cabaña",
            "path": "/uploads/cabanas/cabana-1.jpg",
            "_id": "682a501cf70551b2f9498b9d"
        },
        {
            "descripcion": "Interior con chimenea",
            "path": "/uploads/cabanas/cabana-2.jpg",
            "_id": "682a501cf70551b2f9498b9e"
        }
    ]
}
const reservaPrueba =
{
    "_id": "682a501bf70551b2f9498b8e",
    "huespedReservador": "682a4b311783e54a67a5926c",
    "alojamiento": "682a468ddebb4ee7b58ffadb",
    "rangoFechas": {
        "fechaInicio": "2025-05-03T10:00:00.000Z",
        "fechaFin": "2025-06-03T10:00:00.000Z",
        "_id": "682a501bf70551b2f9498b8f"
    },
    "cantHuespedes": 3,
    "estado": "pendiente",
    "precioPorNoche": 150,
    "fechaAlta": "2025-05-18T21:24:43.986Z",
    "createdAt": "2025-05-18T21:24:43.994Z",
    "updatedAt": "2025-05-18T21:24:43.994Z",
    "__v": 0
}
const alojamientoSinReserva = 
{
    agregarReserva: jest.fn(function(reserva) {
        this.reservas.push(reserva)
    }),
    "id": "682a468ddebb4ee7b58ffadb",
    "anfitrion": {
        "_id": "682a48c11783e54a67a59253",
        "__v": 0,
        "email": "facundo@gmail.com",
        "nombre": "facundo",
        "tipo": "anfitrion"
    },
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
                "nombre": "Argentina",
                "_id": "682a501cf70551b2f9498b9a"
            },
            "_id": "682a501cf70551b2f9498b9b"
        },
        "latitud": "-40.7627",
        "longitud": "-71.6453",
        "_id": "682a501cf70551b2f9498b9c"
    },
    "cantHuespedes": 4,
    "caracteristicas": [
        "wifi",
        "piscina"
    ],
    "reservas": [],
    "fotos": [
        {
            "descripcion": "Vista exterior de la cabaña",
            "path": "/uploads/cabanas/cabana-1.jpg",
            "_id": "682a501cf70551b2f9498b9d"
        },
        {
            "descripcion": "Interior con chimenea",
            "path": "/uploads/cabanas/cabana-2.jpg",
            "_id": "682a501cf70551b2f9498b9e"
        }
    ]
}

test('Debe buscar el alojamiento con id', async () => {
    // Arrange
    const mockAlojamientoRepository = {
        findById: jest.fn().mockResolvedValue(alojamientoPrueba1) // Fakeame el metodo findById, y cuando sea llamado, devolve alojamientoPrueba
    }
    const alojamientoService = new AlojamientoService(mockAlojamientoRepository)

    // Act
    const alojamientoBuscado = await alojamientoService.findById("682a49b21783e54a67a59257")

    // Assert
    expect(mockAlojamientoRepository.findById).toHaveBeenCalledWith("682a49b21783e54a67a59257")
    expect(alojamientoBuscado).toEqual(alojamientoPrueba1)
})

test('Debe buscar todos los alojamientos', async () => {
    // Arrange
    const mockAlojamientoRepository = {
        findAll: jest.fn().mockResolvedValue([alojamientoPrueba2, alojamientoPrueba1]), 
        countAll: jest.fn().mockResolvedValue(2)
    }
    const alojamientoService = new AlojamientoService(mockAlojamientoRepository)

    // Act
    const alojamientosBuscados = await alojamientoService.findAll({})

    // Assert
    expect(mockAlojamientoRepository.findAll).toHaveBeenCalled()
    expect(alojamientosBuscados).toEqual(alojamientosUnoYDosPaginados)
})

// test('Debe buscar todos los alojamientos filtrados', async () => {
//     // Arrange
//     const mockAlojamientoRepository = {
//         findAll: jest.fn().mockResolvedValue(/*EEEE*/), 
//         countAll: jest.fn().mockResolvedValue(/* EEEEE */)
//     }
//     const alojamientoService = new AlojamientoService(mockAlojamientoRepository)

//     // Act
//     const alojamientosBuscados = await alojamientoService.findAll(filtros)

//     //Assert
//     expect(mockAlojamientoRepository.findAll).toHaveBeenCalledWith(/* EEE*/)
//     expect(alojamientosBuscados).toEqual(/* EEEEE */)
// })

test('Un huesped no debe poder crear un alojamiento', async() => {
    // Arrange
    const mockUsuarioRepository = {
        findById: jest.fn().mockResolvedValue(huespedmati)
    }
    const mockAlojamientoRepository = {}    
    const alojamientoService = new AlojamientoService(mockAlojamientoRepository, mockUsuarioRepository)
    
    // Act & Assert
    expect(alojamientoService.create(alojamientoRequestAnfitrion)).rejects.toThrow(ConflictError) // El rejects es rechazar la promesa, no rechazar el throw de error
    expect(mockUsuarioRepository.findById).toHaveBeenCalledWith("682a49b21783e54a67a5925b")
})

test('Un precio por noche negativo no debe dejar crear un alojamiento', async() => {
    // Arrange
    const mockUsuarioRepository = {
        findById: jest.fn().mockResolvedValue(anfitrionFacu)
    }
    const mockAlojamientoRepository = {}    
    const alojamientoService = new AlojamientoService(mockAlojamientoRepository, mockUsuarioRepository)
    
    // Act & Assert
    expect(alojamientoService.create(alojamientoRequestPrecioNegativo)).rejects.toThrow(ConflictError) // El rejects es rechazar la promesa, no rechazar el throw de error
    expect(mockUsuarioRepository.findById).toHaveBeenCalledWith("682a49b21783e54a67a5925b")
})

test('Un anfitrion debe poder crear un alojamiento', async() => {
    // Arrange
    const mockUsuarioRepository = {
        findById: jest.fn().mockResolvedValue(anfitrionFacu)
    }
    const mockAlojamientoRepository = {
        save: jest.fn().mockResolvedValue(alojamientoEsperado)
    }    
    const alojamientoService = new AlojamientoService(mockAlojamientoRepository, mockUsuarioRepository)
    
    // Act
    const alojamientoCreado = await alojamientoService.create(alojamientoRequestAnfitrion)

    // Assert
    expect(mockUsuarioRepository.findById).toHaveBeenCalledWith("682a49b21783e54a67a5925b")
    expect(alojamientoCreado).toEqual(alojamientoEsperado)
})

test('Una reserva se debe agregar correctamente a un alojamiento', async() => {
    // Arrange

    const mockAlojamientoRepository = {
        findById: jest.fn().mockResolvedValue(alojamientoSinReserva),
        save: jest.fn().mockResolvedValue(alojamientoConReserva)
    }
    const alojamientoService = new AlojamientoService(mockAlojamientoRepository)
    
    // Act
    const alojamientoCreado = await alojamientoService.agregarReserva("682a468ddebb4ee7b58ffadb", reservaPrueba)

    // Assert
    expect(mockAlojamientoRepository.findById).toHaveBeenCalledWith("682a468ddebb4ee7b58ffadb")
    expect(alojamientoCreado).toEqual(alojamientoConReserva)
})
