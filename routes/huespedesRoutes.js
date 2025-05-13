import express from 'express'
import { errorHandler } from "../middleware/errorHandler.js";
import { HuespedesController } from "../controllers/huespedesController.js";

export default function reservasRoutes(getController) {
  const router = express.Router()

  // Creación de una reserva, asegurando la disponibilidad del alojamiento en las fechas seleccionadas.
  router.post("/huespedes", async (req, res, next) => {
    try {
      await getController(HuespedesController).create(req, res)
    } catch (err) {
      next(err)
    }
  });

  router.use(errorHandler);

  return router
}