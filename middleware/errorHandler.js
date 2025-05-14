import { ConflictError } from "../models/excepciones/conflictError.js"
import { NotFoundError } from "../models/Excepciones/notFoundError.js"
import { ValidationError } from "../models/Excepciones/validationError.js"

export function errorHandler(err, req, res, next) {
    console.error(err)

    if (err.constructor.name == ConflictError.name) {
        res.status(409).json({ error: err.message })
        return
    }

    if(err.constructor.name == NotFoundError.name) {
        res.status(404).json({ error: err.message })
        return
    }

    if(err.constructor.name == ValidationError.name) {
        res.status(400).json({ error: err.message })
        return
    }

    res.status(500).json({"error": err.stack})
}