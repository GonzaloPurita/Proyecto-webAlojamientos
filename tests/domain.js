import { Ciudad} from "../src/clases/lugares/ciudad.js"
import { Direccion } from "../src/clases/lugares/direccion.js"
import { Pais } from "../src/clases/lugares/pais.js"
import { Usuario} from "../src/clases/usuario.js"
import { Foto} from "../src/clases/foto.js"
import { RangoFechas} from "../src/clases/rangoFechas.js"
import { Alojamiento} from "../src/clases/alojamiento.js"
import { Reserva} from "../src/clases/reservas/reserva.js"
import { TipodeUsuario} from "../src/utils/enums.js"
import { Moneda} from "../src/utils/enums.js"
import { Caracteristica} from "../src/utils/enums.js"
import { EstadoReserva} from "../src/utils/enums.js"

// Datos de prueba

// Usuarios
const anfitrion1 = new Usuario('Laura Pérez', 'laura@correo.com', TipodeUsuario.ANFITRION)
const huesped1 = new Usuario('Carlos Gomez', 'carlos@correo.com', TipodeUsuario.HUESPED)

// Ubicación
const pais1 = new Pais('Argentina')
const ciudad1 = new Ciudad('Buenos Aires', pais1)
const direccion1 = new Direccion('Av. Libertador', 1234, ciudad1, -34.6037, -58.3816)

// Fotos
const foto1 = new Foto('Vista de la sala', '/imagenes/sala.jpg')
const foto2 = new Foto('Dormitorio principal', '/imagenes/dormitorio.jpg')

// Rango de fechas
const rango1 = new RangoFechas(new Date('2025-04-20'), new Date('2025-04-25'))

// Alojamiento
const alojamiento1 = new Alojamiento(
    anfitrion1,
    'Departamento en Palermo',
    80,
    Moneda.DOLAR_USA,
    direccion1,
    4,
    [Caracteristica.WIFI, Caracteristica.MASCOTAS_PERMITIDAS]
)
    const alojamientos = [alojamiento1]
    const usuarios = [anfitrion1, huesped1]

// Reservas
const reserva1 = new Reserva(huesped1, 1, alojamiento1, rango1, alojamiento1.precioPorNoche)
// Notificacion


let notificacion1 = reserva1.actualizarEstado(EstadoReserva.PENDIENTE)


imprimirNotificacion(notificacion1)
notificacion1 = reserva1.actualizarEstado(EstadoReserva.CONFIRMADA)
imprimirNotificacion(notificacion1)
notificacion1 = reserva1.actualizarEstado(EstadoReserva.CANCELADA)
imprimirNotificacion(notificacion1)

function imprimirNotificacion(notificacion1){
        // LOG DEL ESTADO DEL SISTEMA
    console.log('================ Notificacion ================')

    console.log(notificacion1.mensaje)

    }