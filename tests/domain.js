import { Ciudad} from "../src/clases/lugares/ciudad.js"
import { Direccion } from "../src/clases/lugares/direccion.js"
import { Pais } from "../src/clases/lugares/pais.js"
import { Usuario} from "../src/clases/usuario.js"
import { Foto} from "../src/clases/foto.js"
import { RangoFechas} from "../src/clases/rangoFechas.js"
import { Alojamiento} from "../src/clases/alojamiento.js"
import { CambioEstadoReserva} from "../src/clases/reservas/cambioEstadoReserva.js"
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
    'Luminoso y moderno departamento cerca de parques y restaurantes',
    80,
    Moneda.DOLAR_USA,
    '14:00',
    '11:00',
    direccion1,
    4,
    [Caracteristica.WIFI, Caracteristica.MASCOTAS_PERMITIDAS],
    [], // reservas
    [foto1, foto2]
)
    const alojamientos = [alojamiento1]
    const usuarios = [anfitrion1, huesped1]
// 

imprimirSistema(alojamientos, usuarios)
huesped1.realizarReserva(alojamiento1, rango1, 3)
imprimirSistema(alojamientos, usuarios)
anfitrion1.aceptarReserva(alojamiento1.reservas[0])
imprimirSistema(alojamientos, usuarios)
anfitrion1.leerNotificaciones()
huesped1.leerNotificaciones()
imprimirSistema(alojamientos, usuarios)
huesped1.cancelarReserva(huesped1.reservas[0])
imprimirSistema(alojamientos, usuarios)

function imprimirSistema(alojamientos, usuarios){
        // LOG DEL ESTADO DEL SISTEMA
    console.log('================ ESTADO DEL SISTEMA ================')

    // Alojamiento y sus reservas
    console.log('🏠 ALOJAMIENTOS:\n')

    alojamientos.forEach((aloj) => {
        console.log(`- ${aloj.nombre} (Anfitrión: ${aloj.anfitrion.nombre})`)
        if (aloj.reservas.length === 0) {
            console.log('   Sin reservas.')
        } else {
            aloj.reservas.forEach((res, i) => {
                console.log(`   Reserva ${i + 1}:`)
                console.log(`     - Huesped: ${res.huespedReservador.nombre}`)
                console.log(`     - Desde: ${res.rangoFechas.fechaInicio.toDateString()}`)
                console.log(`     - Hasta: ${res.rangoFechas.fechaFin.toDateString()}`)
                console.log(`     - Estado: ${res.estado}`)
            })
        }
        console.log('')
    })

    // Usuarios y sus reservas + notificaciones
    console.log('👤 USUARIOS:\n')

    usuarios.forEach((user) => {
        console.log(`- ${user.nombre} (${user.tipo})`)
        
        if (user.reservas.length === 0) {
            console.log('   Reservas: Ninguna.')
        } else {
            user.reservas.forEach((res, i) => {
                console.log(`   Reserva ${i + 1}:`)
                console.log(`     - Alojamiento: ${res.alojamiento.nombre}`)
                console.log(`     - Desde: ${res.rangoFechas.fechaInicio.toDateString()}`)
                console.log(`     - Hasta: ${res.rangoFechas.fechaFin.toDateString()}`)
                console.log(`     - Estado: ${res.estado}`)
            })
        }

        if (user.notificacionesPendientes.length === 0) {
            console.log('   Notificaciones: Ninguna.')
        } else {
            console.log('   Notificaciones:')
            user.notificacionesPendientes.forEach((noti, j) => {
                console.log(`     - ${noti.mensaje}`)
            })
        }
        console.log('')
    })

    console.log('====================================================')
}