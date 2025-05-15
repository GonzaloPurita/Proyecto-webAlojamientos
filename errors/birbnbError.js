export class birbnbError extends Error {
  constructor(message, statusCode) {
    super(message)
    this.statusCode = statusCode
    this.status = `${statusCode}`.startsWith('4') ? 'fail' : 'error'
    this.isOperational = true // Es en producción, es decir, para el usuario.
  }
}

export class ConflictError extends birbnbError {
    constructor(message = 'Conflicto con el recurso existente') {  // se lanzara este mensaje por defecto si no se le pasa uno
        super(message, 409)
        this.name = 'ConflictError'
    }
}

export class NotFoundError extends birbnbError {
    constructor(message = 'Recurso no encontrado') { 
        super(message, 404)
        this.name = 'NotFoundError'
    }
}

export class ValidationError extends birbnbError {
    constructor(message = 'Datos de validación inválidos') { 
        super(message)
        this.name = 'ValidationError'
    }
}

export class CastError extends birbnbError {
    constructor(message = 'Casteo inválido') {
        super(message, 400)
        this.name = 'CastError'
    }
}