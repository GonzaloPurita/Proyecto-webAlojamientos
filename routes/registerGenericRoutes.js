import { AlojamientoController } from "../controllers/alojamientoController.js";
import { HealthController } from "../controllers/healthController.js";

export function registerGenericRoutes(app, getController) {

  app.get("/healthCheck", (req, res) =>
    getController(HealthController).health(req, res)
  );
 
  app.get("/alojamiento", (req, res) => {
    getController(AlojamientoController).findAccommodations(req, res)
  })

}