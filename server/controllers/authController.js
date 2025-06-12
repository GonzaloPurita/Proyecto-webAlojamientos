
export class AuthController {
    constructor(usuarioService) {
        this.usuarioService = usuarioService;
    }

    login = async (req, res, next) => {
        try {

            const { user, password } = req.body;
            console.log('Login recibido:', user, password);
            const resultado = await this.usuarioService.login(user, password);

            res.status(200).json(resultado);
        } catch (error) {
            res.status(401).json({ error: error.message });
        }
    }

    //TODO: realizar control de register
}