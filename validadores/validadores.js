export function esNumero(numero) { 
    return typeof numero == 'number'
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

export function esMailValido(mail) { // El test lo que hace es aplicarle la regla al mail, es decir, dado un regex, le aplica este sobre el valor pasado.
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/ 
    if(!regex.test(mail))
        throw new Error("El mail ingresado es inválido")
}

export function esNumeroPositivo(numero) { 
    esNumero(numero)
    if(numero <= 0) // ToDo: verificar la igualdad
        throw new Error("El número ingresado debe ser mayor a 0")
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