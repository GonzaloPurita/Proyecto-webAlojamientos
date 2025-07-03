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
    
    findByEmail = async (req, res, next) => {
        try {
            const email = req.params.email
            const usuario = await this.usuarioService.findByEmail(email)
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
    
    // findAll = async (req,res,next) => {
    //     try{
    //         const usuarios = await this.usuarioService.findAll()
    //         res.status(200).json({usuarios})
    //     } catch(err){
    //         res.status(500).json({error: err.message})
    //         next(error)
    //     }
    // }
}