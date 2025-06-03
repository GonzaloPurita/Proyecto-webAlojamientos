export class ConflictError extends Error {
    constructor(message = 'Conflicto con el recurso existente') {  // se lanzara este mensaje por defecto si no se le pasa uno
        super(message);
        this.name = 'ConflictError';
    }
}