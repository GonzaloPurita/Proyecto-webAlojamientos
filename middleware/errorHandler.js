import { ConflictError } from "../models/excepciones/conflictError.js"

export function errorHandler(err, req, res, next) {
    console.error(err)

    if (err.constructor.name == ConflictError.name) {
        res.status(409).json({ error: err.message })
        return
    }

    res.status(500).json({"error": err.stack})
}