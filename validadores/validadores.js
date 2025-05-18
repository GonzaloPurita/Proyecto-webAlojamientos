import { EstadoReserva } from "../models/entities/enums/estadoReserva.js";

export function esNumero(... numeros) { 
    if(!numeros.every(numero => typeof numero === 'number' && 
        !isNaN(numero) && isFinite(numero)))
        throw new Error("El valor ingresado no es un número")
}

export function esValorDelEnum(tipoEnum, valor) {
    if (!Object.values(tipoEnum).includes(valor)) {
        throw new Error(`El valor ingresado: "${valor}" no es parte de: "${Object.values(tipoEnum).join(', ')}"`);
    }
}

export function esString(cadena) { 
    if(typeof cadena != 'string')
        throw new Error("El valor ingresado no es un string")
}

export function esDeLaClase(tipoClase, valor) {
    if(!(valor instanceof tipoClase))
        throw new Error(`El valor ingresado: "${valor}" no es del tipo: "${tipoClase.name}"`)
}

export function sonDeLaClase(entidades, tiposClase) {
    if (entidades.length !== tiposClase.length) {
        throw new Error("Los arrays de entidades y tipos de clase deben tener la misma longitud");
    }

    entidades.forEach((entidad, index) => {
        const tipoClase = tiposClase[index];
        esDeLaClase(tipoClase, entidad);
    });
}

export function esMailValido(mail) { // El test lo que hace es aplicarle la regla al mail, es decir, dado un regex, le aplica este sobre el valor pasado.
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/ 
    if(!regex.test(mail))
        throw new Error("El mail ingresado es inválido")
}

export function esNumeroPositivo(... numeros) { 
    esNumero(... numeros)
    if(!numeros.every(numero => numero > 0)) 
        throw new Error("El valor ingresado no es un número positivo")
}

export function esNoNuloNiUndefined(tipoClase, ... valores) { 
    valores.forEach((valor, index) => {
        if(valor == null || valor == undefined) {
            throw new Error(`El valor ingresado en la posición '${index + 1}' es nulo o indefinido en la clase: "${tipoClase}"`)
        }
    })
}

export function esPathValido(tipoClase, path) {
    const regex = /^(?:[a-zA-Z]:)?(?:[\\/][\w\s.-]+)+[\\/]?$/
    if(!regex.test(path))
        throw new Error(`El path ingresado en '${tipoClase}' es inválido!`)
}

export function latitudValida(latitud) {
    esNumero(latitud)
    if (latitud < -90 || latitud > 90) {
        throw new Error(`La latitud ingresada '${latitud}' es inválida!`)
    }
}

export function longitudValida(longitud) {
    esNumero(longitud)
    if (longitud < -180 || longitud > 180) {
        throw new Error(`La longitud ingresada '${longitud}' es inválida!`)
    }
}

export function esUnaUbicacion(ubicacion) {
    if(!ubicacion instanceof Direccion || !ubicacion instanceof Pais || !ubicacion instanceof Ciudad) 
        throw new Error(`El valor ingresado: "${ubicacion}" no es una ubicación válida`)

}

export function verificarReservaYaCancelada(reserva) {
    if(reserva.estado == EstadoReserva.CANCELADA){
        throw new Error("La reserva ya ha sido cancelada")
    }
}