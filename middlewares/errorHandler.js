import { BirBnBError, ValidationError } from "../errors/birbnbError.js"
import dotenv from "dotenv";
dotenv.config(); 

export const errorHandler = (err, req, res, next) => {
  // Si el error no tiene código, le pongo 500 (error del servidor)
  err.statusCode = err.statusCode || 500
  err.status = err.status || 'error'

  // Cuando se setea en valor de NODE_ENV en el .env como Developer, ves TODO tipo de error y mucho más detallado
  if (process.env.NODE_ENV === 'development') {
    res.status(err.statusCode).json({
      status: err.status,   // tipo de error: 'error' o 'fail'--> error para '5xx' y fail para '4xx'
      error: err,           // todo el error completo, todo lo particular de cada error personalizado
      stack: err.stack      // todo el trackeo del error
    })
  } else {
    // Cuando se setea en valor de NODE_ENV en el .env como Produccion ocultamos detalles al usuario, ya que significa que la app ya está en manos del usuario
    // Si es un error esperado (isOperational == true)
    if (err.isOperational) { 
      res.status(err.statusCode).json({
        status: err.status,
        message: err.message 
      })
    } else {
      // Si es un error inesperado (algo raro que no preveíamos)
      console.error('ERROR 💥', err)
      res.status(500).json({
        status: 'error',
        message: 'Algo salió mal'
      })
    }
  }
}