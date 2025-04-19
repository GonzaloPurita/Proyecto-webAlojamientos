import { HealthController } from "../controllers/healthController.js";
export function registerGenericRoutes(app, getController) {
    app.get("/health", (req, res) =>
      getController(HealthController).health(req, res)
    );

  }