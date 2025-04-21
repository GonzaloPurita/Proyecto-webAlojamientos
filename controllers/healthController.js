//TODO: -Fijarse que es mejor, si implementar un metodo o una clase para el HealthController y demas?
export class HealthController {
    health = (req,res) => {
        res.status(200).json({status: 'ok'});
    };
}   