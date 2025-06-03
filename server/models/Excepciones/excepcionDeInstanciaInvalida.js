class excepcionDeInstanciaInvalida extends Error {
    constructor(mensaje) {
        super(mensaje);
        this.name = 'excepcionDeInstanciaInvalida';
    }
}

/*

 -- COMO LANZARLA --

    function esDeLaClase(tipoClase, valor) {
        if(!(valor instanceof tipoClase))
        throw new excepcionDeInstanciaInvalida(`El valor ingresado: "${valor}" no es del tipo: "${tipoClase.name}"`)
    }

 -- COMO ATRAPARLA --

    try {
        hacerAlgo();
    } catch (error) {
       // TODO: Manejar el error con otra excepcion para ser atrapada por una capa superior
    }

*/