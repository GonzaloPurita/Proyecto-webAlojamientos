class excepcionDeNumeroInvalido extends Error {
    constructor(mensaje) {
        super(mensaje);
        this.name = 'excepcionDeNumeroInvalido';
    }
}