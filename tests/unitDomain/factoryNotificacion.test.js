import { Reserva } from "../../models/entities/reservas/reserva.js";
import { Usuario } from "../../models/entities/usuario.js";
import { Pais } from "../../models/entities/lugares/pais.js";
import { Ciudad } from "../../models/entities/lugares/ciudad.js";
import { Direccion } from "../../models/entities/lugares/direccion.js";
import { Alojamiento } from "../../models/entities/alojamientos/alojamiento.js";
import { RangoFechas } from "../../models/entities/rangoFechas.js";
import { EstadoReserva } from "../../models/entities/enums/estadoReserva.js";
import { FactoryNotificacion } from "../../models/entities/notificaciones/factoryNotificacion.js";
import { GestionNotificacion } from "../../models/entities/enums/gestionNotificacion.js";
import { TipoDeUsuario } from "../../models/entities/enums/tipoDeUsuario.js";
import { describe, expect, jest, test } from "@jest/globals"

const huesped1 = new Usuario("Valentin", "pepito@gmail.com", TipoDeUsuario.HUESPED)
const anfitrion1 = new Usuario("Ricardo Fort", "elgeneral@gmail.com", TipoDeUsuario.ANFITRION)
const argentina = new Pais("Argentina")
const buenosAires = new Ciudad("Buenos Aires", argentina)
const direccion1 = new Direccion("Av. Livertador", 225, buenosAires)
const alojamientoPalermo = new Alojamiento(anfitrion1, "Alojamiento Palermo", direccion1)
const rangoFechas1 = new RangoFechas(
    new Date("2025-05-18"),
    new Date("2025-05-20")
) 
const factoryNotificacion = new FactoryNotificacion()

describe("Tests Reservas", () => {
  test("Si la reserva está en estado PENDIENTE se crea una notificacion para el anfitrion", () => {
    const reserva1 = new Reserva(huesped1, alojamientoPalermo, rangoFechas1);
    reserva1.actualizarEstado(EstadoReserva.PENDIENTE);

        const notificacion = factoryNotificacion.crearNotificacionSegunReserva(reserva1, null, GestionNotificacion.PENDIENTE)

    expect(
        notificacion.mensaje
    ).toBe("¡Valentin realizó una reserva para el 18/5/2025 de 2 días en Alojamiento Palermo!");

    expect(
        notificacion.usuario
    ).toBe(anfitrion1)
  });
  
  test("Si la reserva está en estado CONFIRMADA se crea una notificacion para el huesped", () => {
    const reserva1 = new Reserva(huesped1, alojamientoPalermo, rangoFechas1);
    reserva1.actualizarEstado(EstadoReserva.CONFIRMADA);

    const notificacion = factoryNotificacion.crearNotificacionSegunReserva(reserva1, null, GestionNotificacion.CONFIRMADA)

    expect(
        notificacion.mensaje
    ).toBe("¡Tu reserva para el 18/5/2025 en Alojamiento Palermo fue confirmada!");

    expect(
        notificacion.usuario
    ).toBe(huesped1)
  });
  
  test("Si la reserva está en estado CANCELADA debido a un rechazo se crea una notificacion para el huesped", () => {
    const reserva1 = new Reserva(huesped1, alojamientoPalermo, rangoFechas1);
    reserva1.actualizarEstado(EstadoReserva.CANCELADA);
    
    const notificacion = factoryNotificacion.crearNotificacionSegunReserva(reserva1, "Reparaciones en alojamiento", GestionNotificacion.RECHAZADA)

    expect(
        notificacion.mensaje
    ).toBe("Valentin, tu reserva para el 18/5/2025 en Alojamiento Palermo fue cancelada debido a: Reparaciones en alojamiento");

    expect(
        notificacion.usuario
    ).toBe(huesped1)
  });

  test("Si la reserva está en estado CANCELADA se crea una notificacion para el anfitrion", () => {
   const reserva1 = new Reserva(huesped1, alojamientoPalermo, rangoFechas1);
    reserva1.actualizarEstado(EstadoReserva.CANCELADA);
    
    const notificacion = factoryNotificacion.crearNotificacionSegunReserva(reserva1, "Problemas personales", GestionNotificacion.CANCELADA)
    
    expect(
        notificacion.mensaje
    ).toBe("¡Valentin canceló la reserva del 18/5/2025 en Alojamiento Palermo debido a: Problemas personales!");

    expect(
        notificacion.usuario
    ).toBe(anfitrion1)
  });
});