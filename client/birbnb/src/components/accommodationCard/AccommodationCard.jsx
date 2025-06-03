import AccomodationImage from '../accomodationImage/AccommodationImage.jsx'
import AccommodationCharasteristics from '../accommodationCharacteristics/AccommodationCharasteristics.jsx';

function AccommodationCard({alojamiento}) {
    const {
        nombre,
        descripcion,
        precioPorNoche,
        moneda,
        direccion,
        fotos,
        caracteristicas,
    } = alojamiento;

    return (
        <>
            <AccomodationImage foto={fotos[0]}/>
            <h4>{nombre}</h4>   
            <div>
                < i class='bx  bx-location-alt-2'></i>
                <h5>{direccion.calle} {direccion.altura}, {direccion.ciudad.nombre}</h5>
            </div>
            <AccommodationCharasteristics caracteristicas={caracteristicas} />
            <h4>{precioPorNoche}</h4>  
        </> 
    )
}
export default AccommodationCard