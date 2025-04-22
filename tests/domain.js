import { Ciudad} from "../models/entities/lugares/ciudad.js"
import { Direccion } from "../models/entities/lugares/direccion.js"
import { Pais } from "../models/entities/lugares/pais.js"
import { Usuario} from "../models/entities/usuario.js"
import { Foto} from "../models/entities/foto.js"
import { RangoFechas} from "../models/entities/rangoFechas.js"
import { Alojamiento} from "../models/entities/alojamiento.js"
import { Reserva} from "../models/entities/reservas/reserva.js"
import { TipodeUsuario} from "../models/entities/enums/tipoDeUsuario.js"
import { Moneda} from "../models/entities/enums/moneda.js"
import { Caracteristica} from "../models/entities/enums/caracteristica.js"
import { EstadoReserva} from "../models/entities/enums/estadoReserva.js"

const persona1 = new Usuario("Pepe Argento", "aa", TipodeUsuario.HUESPED)
const argentina = new Pais("Argentina")
const buenosAires = new Ciudad("Buenos Aires", argentina)
const ubi1 = new Direccion("Av. Livertador", 225, buenosAires)
const alojamientoPalermo = new Alojamiento(persona1, "Depto Palermo City", ubi1)

alojamientoPalermo.agregarReserva("aaa")