import { Reserva } from "../../models/entities/reservas/reserva.js";
import { Usuario } from "../../models/entities/usuario.js";
import { Pais } from "../../models/entities/lugares/pais.js";
import { Ciudad } from "../../models/entities/lugares/ciudad.js";
import { Direccion } from "../../models/entities/lugares/direccion.js";
import { Alojamiento } from "../../models/entities/alojamientos/alojamiento.js";
import { RangoFechas } from "../../models/entities/rangoFechas.js";
import { EstadoReserva } from "../../models/entities/enums/estadoReserva.js";
import { describe, expect, jest, test } from "@jest/globals"

describe("Tests Reservas", () => {
  test("Al actualizar el estado de la reserva esta queda en el Estado correcto", () => {
    const reserva1 = new Reserva({nombre: 'Valentin'}, {nombre: 'Alojamiento Palermo'}, {fecha: "2025-05-18"});
    
    reserva1.actualizarEstado(EstadoReserva.PENDIENTE);
    expect(reserva1.estado).toBe(EstadoReserva.PENDIENTE);
    
    reserva1.actualizarEstado(EstadoReserva.CONFIRMADA);
    expect(reserva1.estado).toBe(EstadoReserva.CONFIRMADA);
    
    reserva1.actualizarEstado(EstadoReserva.CANCELADA);
    expect(reserva1.estado).toBe(EstadoReserva.CANCELADA);
  });
  
  test("No se pueden cancelar reservas ya canceladas", () => {
    const reserva1 = new Reserva({nombre: 'Valentin'}, {nombre: 'Alojamiento Palermo'}, {fecha: "2025-05-18"});
    reserva1.actualizarEstado(EstadoReserva.PENDIENTE);
    reserva1.actualizarEstado(EstadoReserva.CANCELADA);

    expect(() => reserva1.actualizarEstado(EstadoReserva.CANCELADA)).toThrow("La reserva ya ha sido cancelada");
  });
});

