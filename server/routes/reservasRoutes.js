import { ReservasController } from "../controllers/reservasController.js";
import express from 'express';
import { errorHandler } from "../middlewares/errorHandler.js";

export default function reservasRoutes(getController) {
  const router = express.Router()

  // Creación de una reserva, asegurando la disponibilidad del alojamiento en las fechas seleccionadas.
  router.post("/reservas", async (req, res, next) => {
    try {
      await getController(ReservasController).create(req, res)
    } catch (err) {
      next(err)
    }
  });

  router.get("/reservas", async (req, res, next) => { // ruta para filtrar por ID huesped ---> localhost:3000/reservas?huespedId=1
    try {
      await getController(ReservasController).findAll(req, res)
    } catch (err) {
      next(err)
    }
  }
  );

  router.get("/reservas/:id", async (req, res, next) => {
    try {
      await getController(ReservasController).findById(req, res)
    } catch (err) {
      next(err)
    }
  }
  );

  router.delete("/reservas/:id", async (req, res, next) => {
    try {
      await getController(ReservasController).delete(req, res)
    } catch (err) {
      next(err)
    }
  }
  );

  router.put("/reservas/:id", async (req, res, next) => {
    try {
      await getController(ReservasController).update(req, res)
    } catch (err) {
      next(err)
    }
  }
  );
  
  router.patch("/gestion/:accion/:id", async (req, res, next) => {
    try {
      await getController(ReservasController).gestionarEstado(req, res);
    } catch (err) {
      next(err);
    }
  });

  router.use(errorHandler);

  return router
}