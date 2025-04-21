//TODO: Correccion - Ojo 1 solo archivo de enums - 1 archivo por cada enum
const TipodeUsuario = {
    HUESPED: 'huesped',
    ANFITRION: 'anfitrion'
}
Object.freeze(TipodeUsuario);

const Moneda = {
    DOLAR_USA: 'dolar',
    PESO_ARG: 'peso argentino',
    REALES: 'reales'
}
Object.freeze(Moneda)

const Caracteristica = {
    WIFI: 'wifi',
    PISCINA: 'piscina',
    MASCOTAS_PERMITIDAS: 'mascotas permitidas',
    ESTACIONAMIENTO: 'estacionamiento'
} 
Object.freeze(Caracteristica)

const EstadoReserva = {
    PENDIENTE: 'pendiente',
    CONFIRMADA: 'confirmada',
    CANCELADA: 'cancelada'
}
Object.freeze(EstadoReserva)

export {TipodeUsuario, Moneda, Caracteristica, EstadoReserva}