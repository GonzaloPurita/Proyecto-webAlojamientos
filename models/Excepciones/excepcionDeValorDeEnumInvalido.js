class excepcionDeValorDeEnumInvalido extends Error {
    constructor(mensaje) {
        super(mensaje);
        this.name = 'excepcionDeValorDeEnumInvalido';
    }
}