class excepcionDeStringInvalido extends Error {
    constructor(mensaje) {
        super(mensaje);
        this.name = 'excepcionDeStringInvalido';
    }
}