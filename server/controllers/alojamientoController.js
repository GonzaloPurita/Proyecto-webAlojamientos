export class AlojamientoController {
    constructor(alojamientoService) {
        this.alojamientoService = alojamientoService
    }

    findAll = async (req, res, next) => {
        try {
            const parametros = req.query
            const alojamientosPaginados = await this.alojamientoService.findAll(parametros)
            res.status(200).json(alojamientosPaginados)
        } catch(error) {
            next(error)
        }
    }

    findById = async(req, res, next) => {
        try {
            const id = req.params.id
            const alojamiento = await this.alojamientoService.findById(id)
            res.status(200).json(alojamiento)
        } catch(error) {
            next(error)
        }
    }
    
    findByIdAnfitrion = async(req, res, next) => {
        try {
            const idAnfitrion = req.params.idAnfitrion
            const alojamientos = await this.alojamientoService.findByIdAnfitrion(idAnfitrion)
            res.status(200).json(alojamientos)
        } catch(error) {
            next(error)
        }
    }
    
    findReservasAnfitrion = async (req, res, next) => {
        try {
            const anfitrion = req.params.id
            const reservas = await this.alojamientoService.findReservasAnfitrion(anfitrion)
            res.status(200).json(reservas)
        } catch(error) {
            next(error)
        }
    }


    create = async(req, res, next) => {
        try{
            const alojamiento = await this.alojamientoService.create(req.body)
            res.status(201).json(alojamiento)
        } catch(error) {
            next(error)
        }
    }
}
