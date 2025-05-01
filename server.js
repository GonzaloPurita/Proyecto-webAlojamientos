import express from "express";
import healtCheckRoute from "./routes/healthRoute.js"
import alojamientoRoutes from "./routes/alojamientoRoutes.js";
import routes from "./routes/routes.js";

export class Server {
  #controllers = {}
  #app
  #routes

  constructor(app, port = 3000) {
    this.#app = app
    this.port = port
    this.#routes = []
    this.#app.use(express.json()) 
    /* Esto es para habilitar el middleware que tiene express. Este parsea un JSON enviado desde una ruta
    a un Objeto de JavaScript llamado 'body' (req.body). Es esencial para que cuando se haga un POST o un PUT
    accedamos bien a la información*/
  }

  get app() {
    return this.#app
  }

  setController(controllerClass, controller) {
    this.#controllers[controllerClass.name] = controller
  }

  getController(controllerClass) {
    const controller = this.#controllers[controllerClass.name]
    if (!controller) {
      throw new Error("Controller missing for the given route.")
    }
    return controller;
  }

  addRoute(route) {
    this.#routes.push(route)
  }

  /* app.use(Router) necesita por parametro un Router, por ende, le podemos pasar las funciones (almacenadas en al coleccion de routes) ya que 
  tienen rutas que las almacenan en un router.Express, devolviendo el mismo, pudiendo ser compatible con el app.use*/
  configureRoutes() {
    this.#routes.forEach(route => this.#app.use(route(this.getController.bind(this)))) 
  } // El bind se hace ya que como el getController se va a pasar a una funcion, esta última no sabría quien es el THIS del THIS.getController, entonces daría error

  launch() {
    this.app.listen(this.port, () => {
      console.log("Server running on port " + this.port)
    });
  }
}