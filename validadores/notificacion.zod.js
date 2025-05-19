import { z } from "zod"
import { Usuario } from "../models/entities/usuario.js"

export const queryNotificacionPageLimit = z.object({
    pageNum: z.string().regex(/^\d+$/,"pageNum debe ser un numero").optional().transform((val) => parseInt(val ?? '1')),
    limit: z.string().regex(/^\d+$/,"limit debe ser un numero").optional().transform((val) => parseInt(val ?? '1'))
})

export const queryBodyCreate = z.object({
    mensaje: z.string().min(1,"el mensaje es requerido"),
    usuario: z.string().length(24,"userId invalido").nonempty("userId requerido")
})