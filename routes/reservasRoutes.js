import { ReservasController } from "../controllers/reservasController.js";
import express from 'express'

export default function reservasRoutes(getController) {
  const router = express.Router()

  // Creación de una reserva, asegurando la disponibilidad del alojamiento en las fechas seleccionadas.
  router.post("/reservas", async (req, res) => {
    await getController(ReservasController).create(req, res)
    // try {
    //   await getController(reservasController).create(req, res)
    // } catch (err) {
    //   next(err)
    // }
  });

  router.get("/reservas", async (req, res) => { // ruta para filtrar por ID huesped ---> localhost:3000/reservas?huespedId=1
    await getController(ReservasController).findAll(req, res)
    // try {
    //   getController(reservasController).findAll(req, res)
    // } catch (error) {
    //   next(error)
    // }
  }
  );

  router.get("/reservas/:id", (req, res) => {
    getController(ReservasController).findById(req, res)
  }
  );

  // router.get("/reservas/:huespedId", async (req, res) => {
  //   await getController(ReservasController).findByHuespedResevadorId(req, res)
  //   // try {
  //   // } catch (err) {
  //   //   next(err)
  //   // }
  // }
  // );

  router.delete("/reservas/:id", async (req, res) => {
    await getController(ReservasController).delete(req, res)
  }
  );

  //router.use(productsErrorHandler)

  return router
}