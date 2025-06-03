import { Ciudad} from "../models/entities/lugares/ciudad.js"
import { Direccion } from "../models/entities/lugares/direccion.js"
import { Pais } from "../models/entities/lugares/pais.js"
import { Usuario} from "../models/entities/usuario.js"
import { Reserva } from "../models/entities/reservas/reserva.js"
import { Alojamiento } from "../models/entities/alojamientos/alojamiento.js"
import { RangoFechas } from "../models/entities/rangoFechas.js"

// ---------------------------------  UNIVERSO 1 ---------------------------------
const huesped1 = new Usuario("Pepe Argento", "pepito@gmail.com", TipoDeUsuario.HUESPED)
const anfitrion1 = new Usuario("Ricardo Fort", "elgeneral@gmail.com", TipoDeUsuario.ANFITRION)
const argentina = new Pais("Argentina")
const buenosAires = new Ciudad("Buenos Aires", argentina)
const direccion1 = new Direccion("Av. Livertador", 225, buenosAires)
const alojamientoPalermo = new Alojamiento(anfitrion1, "Depto Palermo City", direccion1)
const rangoFechas1 = new RangoFechas(
    new Date("2025-05-17"),
    new Date("2025-05-19")
) 
const rangoFechas6 = new RangoFechas(
    new Date("2025-06-20"),
    new Date("2025-06-25")
)
const reserva1 = new Reserva(huesped1, alojamientoPalermo, rangoFechas1)
reserva1.actualizarEstado(EstadoReserva.PENDIENTE)
const reserva2 = new Reserva(huesped1, alojamientoPalermo, rangoFechas6)
reserva2.actualizarEstado(EstadoReserva.PENDIENTE)
// ------------------------------------------------------------------------------

// ---------------------------------  UNIVERSO 2 ---------------------------------
const huesped2 = new Usuario("María López", "maria.lopez@gmail.com", TipoDeUsuario.HUESPED)
const anfitrion2 = new Usuario("Julieta Ortega", "julieta.ortega@gmail.com", TipoDeUsuario.ANFITRION)
const españa = new Pais("España")
const madrid = new Ciudad("Madrid", españa)
const direccion2 = new Direccion("Calle Mayor", 101, madrid)
const alojamientoMadrid = new Alojamiento(anfitrion2, "Ático en Madrid Centro", direccion2)
const rangoFechas2 = new RangoFechas(
    new Date("2025-06-01"),
    new Date("2025-06-10")
)
const rangoFechas7 = new RangoFechas(
    new Date("2025-07-01"),
    new Date("2025-07-05")
)
const reserva7 = new Reserva(huesped2, alojamientoMadrid, rangoFechas7)
const reserva2 = new Reserva(huesped2, alojamientoMadrid, rangoFechas2)
// ------------------------------------------------------------------------------

// ---------------------------------  UNIVERSO 3 ---------------------------------
const huesped3 = new Usuario("Juan Pérez", "juan.perez@hotmail.com", TipoDeUsuario.HUESPED)
const anfitrion3 = new Usuario("Carlos Tevez", "carlitos@boca.com", TipoDeUsuario.ANFITRION)
const uruguay = new Pais("Uruguay")
const montevideo = new Ciudad("Montevideo", uruguay)
const direccion3 = new Direccion("Rambla Gandhi", 456, montevideo)
const alojamientoMontevideo = new Alojamiento(anfitrion3, "Casa con vista al mar", direccion3)
const rangoFechas3 = new RangoFechas(
    new Date("2025-07-15"),
    new Date("2025-07-20")
)
const rangoFechas8 = new RangoFechas(
    new Date("2025-08-10"),
    new Date("2025-08-15")
)
const reserva8 = new Reserva(huesped3, alojamientoMontevideo, rangoFechas8)
const reserva3 = new Reserva(huesped3, alojamientoMontevideo, rangoFechas3)
// ------------------------------------------------------------------------------

// ---------------------------------  UNIVERSO 4 ---------------------------------
const huesped4 = new Usuario("Lucía Fernández", "lucia.fdz@gmail.com", TipoDeUsuario.HUESPED)
const anfitrion4 = new Usuario("Diego Maradona", "d10s@gmail.com", TipoDeUsuario.ANFITRION)
const italia = new Pais("Italia")
const roma = new Ciudad("Roma", italia)
const direccion4 = new Direccion("Via del Corso", 300, roma)
const alojamientoRoma = new Alojamiento(anfitrion4, "Departamento en Roma histórica", direccion4)
const rangoFechas4 = new RangoFechas(
    new Date("2025-08-05"),
    new Date("2025-08-12")
)
const rangoFechas9 = new RangoFechas(
    new Date("2025-09-01"),
    new Date("2025-09-07")
)
const reserva9 = new Reserva(huesped4, alojamientoRoma, rangoFechas9)
const reserva4 = new Reserva(huesped4, alojamientoRoma, rangoFechas4)
// ------------------------------------------------------------------------------

// ---------------------------------  UNIVERSO 5 ---------------------------------
const huesped5 = new Usuario("Federico Gómez", "fede.gomez@gmail.com", TipoDeUsuario.HUESPED)
const anfitrion5 = new Usuario("Lali Espósito", "lalipop@gmail.com", TipoDeUsuario.ANFITRION)
const chile = new Pais("Chile")
const santiago = new Ciudad("Santiago", chile)
const direccion5 = new Direccion("Av. Providencia", 789, santiago)
const alojamientoSantiago = new Alojamiento(anfitrion5, "Loft moderno en Santiago", direccion5)
const rangoFechas5 = new RangoFechas(
    new Date("2025-09-10"),
    new Date("2025-09-15")
)
const rangoFechas10 = new RangoFechas(
    new Date("2025-10-05"),
    new Date("2025-10-10")
)
const reserva10 = new Reserva(huesped5, alojamientoSantiago, rangoFechas10)
const reserva5 = new Reserva(huesped5, alojamientoSantiago, rangoFechas5)
// ------------------------------------------------------------------------------