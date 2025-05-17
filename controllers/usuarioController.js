export class UsuarioController {
    constructor(usuarioService) {
        this.usuarioService = usuarioService
    }

    findById = async (req, res, next) => {
        try {
            const id = req.params.id
            const usuario = await this.usuarioService.findById(id)
            res.status(200).json(usuario)
        } catch(error) { 
            next(error) 
        } 
    }

    create = async (req, res, next) => {
        try {
            const usuario = await this.usuarioService.create(req.body)
            res.status(201).json(usuario)
        } catch(error) {
            next(error)
        }
    }
}