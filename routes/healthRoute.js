import { HealthController } from "../controllers/healthController.js";
import express from 'express'

export default function healtCheckRoute(getController) {
    const router = express.Router()

    router.get("/healthCheck", (req, res) =>
      getController(HealthController).health(req, res)
    );

    return router

  }