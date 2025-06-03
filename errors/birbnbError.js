export class BirBnBError extends Error {
  constructor(message, statusCode) {
    super(message)
    this.statusCode = statusCode
    this.status = `${statusCode}`.startsWith('4') ? 'fail' : 'error'
    this.isOperational = true // Es en producción, es decir, para el usuario.
    Error.captureStackTrace(this, this.constructor) // <- esto
  }
}

export class ConflictError extends BirBnBError {
    constructor(message = 'Conflicto con el recurso existente') {  // se lanza este mensaje por defecto si no se le pasa uno
        super(message, 409)
        this.name = 'ConflictError'
    }
}

export class NotFoundError extends BirBnBError {
    constructor(message = 'Recurso no encontrado') { 
        super(message, 404)
        this.name = 'NotFoundError'
    }
}

export class ValidationError extends BirBnBError {
    constructor(message = 'Datos de validación inválidos') { 
        super(message, 400)
        this.name = 'ValidationError'
    }
}

export class CastError extends BirBnBError {
    constructor(message = 'Casteo inválido') {
        super(message, 400)
        this.name = 'CastError'
    }
}

export class BadRequestError extends BirBnBError {
    constructor(message = 'request invalida') {
        super(message, 400)
        this.name = 'BadRequestError'
    }
}