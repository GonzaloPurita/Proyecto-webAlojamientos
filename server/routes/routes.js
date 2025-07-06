import healtCheckRoute from "./healthRoute.js"
import alojamientoRoutes from "./alojamientoRoutes.js"
import usuarioRoutes from "./usuarioRoutes.js"
import reservasRoutes from "./reservasRoutes.js"
import notificacionesRoutes from "./notificacionesRoutes.js"
import authRoutes from "./authRoutes.js"
import caracteristicasRoutes from "./caracteristicasRoutes.js"
import monedasRoutes from "./monedasRoutes.js"

const routes = [
    healtCheckRoute,
    alojamientoRoutes,
    usuarioRoutes,
    reservasRoutes,
    notificacionesRoutes,
    authRoutes,
    caracteristicasRoutes,
    monedasRoutes
]
export default routes