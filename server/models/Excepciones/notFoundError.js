export class NotFoundError extends Error {
    constructor(message = 'Recurso no encontrado') {  // se lanzara este mensaje por defecto si no se le pasa uno
        super(message);
        this.name = 'NotFoundError';
    }
}