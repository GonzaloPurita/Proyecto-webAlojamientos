import { z } from "zod"
import { Usuario } from "../models/entities/usuario.js"

export const queryNotificacionPageLimit = z.object({
    pageNum: z.string().regex(/^\d+$/,"pageNum debe ser un numero").nonempty("Numero de pagina requerido"),
    limit: z.string().regex(/^\d+$/,"limit debe ser un numero").nonempty("limite requerido")
})