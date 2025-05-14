import healtCheckRoute from "./healthRoute.js"
import alojamientoRoutes from "./alojamientoRoutes.js"
import usuarioRoutes from "./usuarioRoutes.js"

const routes = [
    healtCheckRoute,
    alojamientoRoutes,
    usuarioRoutes
]

// El default permite que se pueda importar sin el uso de llaves 
export default routes