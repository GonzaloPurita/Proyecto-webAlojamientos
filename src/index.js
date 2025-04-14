import express from "express"
import "dotenv/config"
const app = express()

app.get("/health", (req,res) =>{
    // Qué hacer cuando se hace una petición a esa ruta
    res.status(200).json({ status: 'ok'})
})

// Cuando sea indefinida la variable entorno del puerto toma 3000
const port = process.env.SERVER_PORT ?? 3000
app.listen(port, () => {
    console.log("El servidor arrancó correctamente en puerto " + port)
})






