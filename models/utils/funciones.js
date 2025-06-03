function estaEntre(value, min, max){
    return value > min && value < max;
}

function estaEntreEstricto(value, min, max){
    return value >= min && value <= max;
}

function estadoAString(estado){
    switch(estado){
        case PENDIENTE: return "Pendiente"; break
        case CONFIRMADA: return "Confirmada"; break
        case CANCELADA: return "Cancelada"; break
    }
}

function remover(item, lista) {
    const index = lista.findIndex(i => i === item);
    if (index !== -1) {
        lista.splice(index, 1);
    }
}

function containsAll(arrayGrande, arrayChico) {
    return arrayChico.every(elemento => arrayGrande.includes(elemento))
} 

function filtrarSegun(criterio) {
    
}

export {estaEntre, estaEntreEstricto, estadoAString, remover, containsAll};
