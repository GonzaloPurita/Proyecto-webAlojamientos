export class UsuarioController {
    constructor(usuarioService) {
        this.usuarioService = usuarioService
    }

<<<<<<< HEAD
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
=======
    findAll = async (req,res) => {
        try{
            const usuarios = await this.usuarioService.findAll()
            res.status(200).json({usuarios})
        } catch(err){
            res.status(500).json({error: err.message})
        }
    }

    findById = async (req, res) => {
        const id = req.params.id
        const usuario = await this.usuarioService.findById(id)
        if(!usuario)
            return res.status(404).json({error: `ID: ${id} no encontrado!`})
        res.status(200).json(usuario)
    }

    create = async (req, res) => {
        try {
            const usuario = this.usuarioService.create(req.body)
            res.status(201).json(usuario)
        } catch(error) {
            console.log("Rompe en crear usuaro :V ahre")
            //next(error)
>>>>>>> E2-Notificaciones
        }
    }
}