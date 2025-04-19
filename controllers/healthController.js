export class HealthController {
    health = (req,res) => {
        res.status(200).send(`
            <div style="display: flex; justify-content: center; align-items: center; height: 100vh;">
            <h1>Health Check OK</h1>
            </div>
        `);
    };
}