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
            const id = Number(req.params.id)
            const alojamiento = await this.alojamientoService.findById(id)
            res.status(200).json(alojamiento)
        } catch(error) {
            next(error)
        }
    }

    create = async(req, res, next) => {
        try{
            const alojamiento = this.alojamientoService.create(req.body)
            res.status(201).json(alojamiento)
        } catch(error) {
            next(error)
        }
    }
}
