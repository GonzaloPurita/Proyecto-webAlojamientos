
export function validarNumeroDePagina(page,limit,totalItems) {
    if(page <=0 && limit<=0){
        return {error: "la pagina y el limite deben ser numeros mayores a cero"}
    }
    if(page <= 0 ) {
        return {error: "la pagina debe ser un numero mayor a cero"}
    }
    if(limit <= 0){
        return {error: "el limite debe ser un numero mayor a cero"}
    }

    const totalPages = Math.ceil(totalItems / limit)

    if(page > totalPages){
        return {
            error: `La pagina solicitada no existe. Total de paginas disponibles: ${totalPages}`
        }
    }

    return {
        page: page,
        total: totalPages 
    }
    
}