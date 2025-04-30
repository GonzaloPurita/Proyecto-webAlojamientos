import { reservasController } from "../controllers/reservasController.js";
import express from 'express'
import { reservasErrorHandler } from "../middlewares/reservasErrorHandler.js";

export default function reservasRoutes(getController) {
  const router = express.Router()

  // Creación de una reserva, asegurando la disponibilidad del alojamiento en las fechas seleccionadas.
  router.post("/reserva", async (req, res, next) => {
    try {
      await getController(reservasController).create(req, res)
    } catch (err) {
      next(err)
    }
  });














  router.get("/products", async (req, res, next) => {
    try {
      getController(ProductController).findAll(req, res)
    } catch (error) {
      next(error)
    }
  }
  );

  router.get("/products/:id", async (req, res, next) => {
    try {
      await getController(ProductController).findById(req, res)
    } catch (err) {
      next(err)
    }
  }
  );

  router.post("/products", async (req, res, next) => {
    try {
      await getController(ProductController).create(req, res)
    } catch (err) {
      next(err)
    }
  }
  );

  router.delete("/products/:id", async (req, res, next) => {
    try {
      await getController(ProductController).delete(req, res)
    } catch (err) {
      next(err)
    }
  });

  router.put("/products/:id", async (req, res, next) => {
    try {
      await getController(ProductController).update(req, res)
    } catch (err) {
      next(err)
    }
  }
  );

  router.use(productsErrorHandler)

  return router
}