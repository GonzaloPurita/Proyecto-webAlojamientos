import { HealthController } from "../controllers/healthController.js";
import express from 'express'

export default function healtCheckRoute(healthController) {
  const router = express.Router

  router.get("/healthCheck", (req, res) =>
    getController(HealthController).health(req, res)
  );

  return router;
}