import { reservasController } from "../controllers/reservasController.js";
import express from 'express'
import { reservasErrorHandler } from "../middlewares/reservasErrorHandler.js";

export default function reservasRoutes(getController) {
  const router = express.Router()

  // Creación de una reserva, asegurando la disponibilidad del alojamiento en las fechas seleccionadas.
  router.post("/reservas", async (req, res) => {
    await getController(reservasController).create(req, res)
    // try {
    //   await getController(reservasController).create(req, res)
    // } catch (err) {
    //   next(err)
    // }
  });

  router.get("/reservas", async (req, res) => {
    getController(reservasController).findAll(req, res)
    // try {
    //   getController(reservasController).findAll(req, res)
    // } catch (error) {
    //   next(error)
    // }
  }
  );

  // router.get("/reservas/:huespedReservadorId", async (req, res, next) => {
  //   try {
  //     await getController(reservasController).findByHuespedResevadorId(req, res)
  //   } catch (err) {
  //     next(err)
  //   }
  // }
  // );

  //router.use(productsErrorHandler)

  return router
}