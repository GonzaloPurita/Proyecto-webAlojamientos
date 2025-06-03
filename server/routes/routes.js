import healtCheckRoute from "./healthRoute.js"
import alojamientoRoutes from "./alojamientoRoutes.js"
import usuarioRoutes from "./usuarioRoutes.js"
import reservasRoutes from "./reservasRoutes.js"
import notificacionesRoutes from "./notificacionesRoutes.js"

const routes = [
    healtCheckRoute,
    alojamientoRoutes,
    usuarioRoutes,
    reservasRoutes,
    notificacionesRoutes
]
export default routes