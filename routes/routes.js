import healtCheckRoute from "./healthRoute.js"
import alojamientoRoutes from "./alojamientoRoutes.js"
import usuarioRoutes from "./usuarioRoutes.js"
import reservasRoutes from "./reservasRoutes.js"

const routes = [
    healtCheckRoute,
    alojamientoRoutes,
    usuarioRoutes,
    reservasRoutes
]

// El default permite que se pueda importar sin el uso de llaves 
export default routes