class excepcionDeMailInvalido extends Error {
    constructor(mensaje) {
        super(mensaje);
        this.name = 'excepcionDeMailInvalido';
    }
}