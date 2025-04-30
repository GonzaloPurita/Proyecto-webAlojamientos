import { HealthController } from "../controllers/healthController.js";
export function registerGenericRoutes(app, getController) {
    app.get("/healthCheck", (req, res) =>
      getController(HealthController).health(req, res)
    );

  }

