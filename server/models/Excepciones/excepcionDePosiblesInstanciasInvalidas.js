class excepcionDePosiblesInstanciasInvalidas extends Error {
    constructor(mensaje) {
        super(mensaje);
        this.name = 'excepcionDePosiblesInstanciasInvalidas';
    } 
} 