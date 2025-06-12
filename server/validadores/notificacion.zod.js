import { z } from "zod"
import { Usuario } from "../models/entities/usuario.js"

export const queryNotificacionPageLimit = z.object({
    pageNum: z.string().regex(/^\d+$/,{message: "pageNum debe ser un numero"}).optional().transform((val) => parseInt(val ?? '1')),
    limit: z.string().regex(/^\d+$/,{message: "limit debe ser un numero"}).optional().transform((val) => parseInt(val ?? '1'))
})

export const queryUserIdValido = z.object({
    userId: z.string().regex(/^[0-9a-fA-F]{24}$/, {message: "userId invalido, debe ser del tipo ObjectID"})
})

export const queryBodyCreate = z.object({
    mensaje: z.string().min(1,{message:"el mensaje es requerido"}),
    usuario: z.string().length(24,{message: "userId invalido"}).nonempty({message: "userId requerido"})
})