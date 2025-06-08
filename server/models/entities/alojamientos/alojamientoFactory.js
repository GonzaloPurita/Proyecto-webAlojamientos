import { TipoDeUsuario } from "../enums/tipoDeUsuario.js";
import { NotFoundError, ValidationError, ConflictError } from "../../../errors/birbnbError.js";
import { Direccion } from "../lugares/direccion.js";
import { Ciudad } from "../lugares/ciudad.js";
import { Pais } from "../lugares/pais.js";
import { Foto } from "../foto.js";
import { Caracteristica } from "../enums/caracteristica.js";
import { Moneda } from "../enums/moneda.js";
import { Alojamiento } from "./alojamiento.js";
import { Usuario } from "../usuario.js";

export class AlojamientoFactory {
  constructor(anfitrion, queryParams) {
    this.queryParams = queryParams;
    this.anfitrion = anfitrion;
    this.alojamiento = null;
  }

  crear() {
    this.validacionDeDatos()
    const direccion = this.crearDireccion(this.queryParams.direccion)
    const nombre = this.queryParams.nombre
    this.alojamiento = new Alojamiento(this.anfitrion, nombre, direccion)
    this.agregarDescripcion()
    this.agregarTodaFoto()
    this.agregarTodaCaracteristica()
    this.agregarCantHuespedes()
    this.agregarMoneda()
    this.agregarHorarioCheckIn()
    this.agregarHorarioCheckOut()
    this.agregarPrecioPorNoche()
    return this.alojamiento
  }

  crearDireccion(direccion) {
    const paisAlojamiento = new Pais(direccion.ciudad.pais.nombre);
    const ciudadAlojamiento = new Ciudad(
      direccion.ciudad.nombre,
      paisAlojamiento
    )
    const direccionAlojamiento = new Direccion(
      direccion.calle,
      Number(direccion.altura),
      ciudadAlojamiento
    )
    direccionAlojamiento.latitud = direccion.latitud
    direccionAlojamiento.longitud = direccion.longitud
    return direccionAlojamiento;
  }

  agregarDescripcion() {
    this.alojamiento.descripcion = this.queryParams.descripcion;
  }

  agregarTodaFoto() {
    const fotosAlojamiento = this.queryParams.fotos.map(
      (fotoData) => new Foto(fotoData.descripcion, fotoData.path)
    );
    this.alojamiento.agregarTodaFoto(fotosAlojamiento);
  }

  agregarTodaCaracteristica() {
    this.alojamiento.agregarTodaCaracteristica(
      this.queryParams.caracteristicas
    );
  }

  agregarCantHuespedes() {
    this.alojamiento.cantHuespedes = this.queryParams.cantHuespedes;
  }

  agregarMoneda() {
    this.alojamiento.moneda = this.queryParams.moneda;
  }

  agregarHorarioCheckIn() {
    this.alojamiento.horarioCheckIn = this.queryParams.horarioCheckIn;
  }

  agregarHorarioCheckOut() {
    this.alojamiento.horarioCheckOut = this.queryParams.horarioCheckOut;
  }

  agregarPrecioPorNoche() {
    this.alojamiento.precioPorNoche = this.queryParams.precioPorNoche;
  }

  validacionDeDatos() {
    this.validarExistenciaNombre()
    this.validarExistenciaDireccion()
    this.validarExistenciaAnfitrion()
    this.validarUsuarioComoAnfitrion()
    this.validarMoneda()
    this.validarPrecioPorNoche()
    this.validarCantidadHuespedes()
  }

  validarExistenciaDireccion() {
    if (!this.queryParams.direccion) {
      throw new ValidationError(
        "¡Faltan el campo 'direccion' para crear un alojamiento!"
      );
    }
  }

  validarExistenciaNombre() {
    if (!this.queryParams.nombre) {
      throw new ValidationError(
        "¡Falta el campo 'nombre' para crear un alojamiento!"
      );
    }
  }

  validarExistenciaAnfitrion() {
    if (!this.anfitrion) {
      throw new NotFoundError("¡Anfitrion no encontrado!");
    }
  }

  validarUsuarioComoAnfitrion() {
    if (this.anfitrion.tipo != TipoDeUsuario.ANFITRION) {
      throw new ConflictError("¡El usuario no es un Anfitrion!");
    }
  }

  validarMoneda() {
    if(!Object.values(Moneda).includes(this.queryParams.moneda)) {
        throw new ConflictError("¡La moneda ingresada es inválida!")
    }
  }

  validarCaracteristicas() {
    if(this.queryParams.caracteristicas.some(c => !Object.values(Caracteristica).includes(c))) {
        throw new ConflictError("¡La característica ingresada es inválida!")
    }
  }

  validarPrecioPorNoche() {
    if(this.queryParams.precioPorNoche < 0) {
        throw new ConflictError("¡El precio por noche ingresado no puede ser negativo!")
    }
  }

  validarCantidadHuespedes() {
    if(this.queryParams.cantHuespedes <= 0) {
        throw new ConflictError("¡La cantidad de huéspedes debe ser mayor a 0!")
    }
  }

    
}
