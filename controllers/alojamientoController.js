export class AlojamientoController {
    constructor(alojamientoService) {
        this.alojamientoService = alojamientoService
    }

    /*Un endpoint para listar alojamientos disponibles, con la posibilidad de aplicar filtros como:
        Ubicación (ciudad, país, coordenadas, etc.).
        Rango de precios.
        Cantidad de huéspedes permitidos.
        Características especiales (Wi-Fi, piscina, mascotas permitidas, etc.).
    Implementación de paginación para mejorar la eficiencia de las consultas.
    */

    findAll = (req, res) => {
        const {ubicaciones, precioMin, precioMax, cantHuespedesMax, caracteristicasBuscadas, page = 1 , limit = 20} = req.query
        const alojamientosPaginados = this.alojamientoService.findAll(req.query) 
        res.json(alojamientosPaginados);
    }

}
