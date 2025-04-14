const {estaEntre, estaEntreEstricto, estadoAString, remover} = require('../utils/funciones');

test('remueve un elemento de la lista', () => {
    const frutas = ['manzana', 'banana', 'pera'];
    remover('banana', frutas);
    expect(frutas).toEqual(['manzana', 'pera']);
});