import AccomodationImage from '../accomodationImage/AccommodationImage.jsx'
import { FaMapMarkerAlt, FaHome, FaStar } from "react-icons/fa"
import "./AccommodationCardHorizontal.css"
import { useNavigate } from 'react-router-dom'
import { useEffect, useState } from 'react'

function AccommodationCardHorizontal({ alojamiento }) {
    const {
        id,
        nombre,
        descripcion,
        precioPorNoche,
        moneda,
        direccion,
        fotos,
        caracteristicas,
        cantHuespedes,
    } = alojamiento;

    const navigate = useNavigate();

    const handleDisponibilidad = () => {
        navigate(`/accommodation/${id}`, { state: { alojamiento } }); // TODO: todavia no funciona redirigir al ID correcto porque los alojamientos de la BD no tienen ID
    };

    const [cambioResolucion, setcambioResolucion] = useState(false);
    useEffect(() => {
        const handleResize = () => {
        const changeResolution = window.innerWidth <= 1100;
        if (changeResolution !== cambioResolucion) {
            setcambioResolucion(changeResolution);
        }
        };

        handleResize();
        window.addEventListener('resize', handleResize);
        return () => window.removeEventListener('resize', handleResize);
    }, [cambioResolucion]); 

    const capitalize = (str) => str.charAt(0).toUpperCase() + str.slice(1);

    const handlePrice = (moneda) => {
        switch(moneda) {
            case 'dolar':
                return 'US$'
            case 'peso argentino':
                return 'ARS$'
            case 'reales':
                return 'R$'
            default:
                return '$'
        }
    }
    
    if(!cambioResolucion)
    return (
        <section className="accommodation-cardHorizontal">
            <div className="accomodation-image-containerHorizontal">
                <AccomodationImage foto={fotos[0]} />
            </div>
            <div className="accommodation-cardHorizontal-info">
                <div className="accommodation-cardHorizontal-name-container">
                    <h4 className="accommodation-cardHorizontal-name">{nombre}</h4>
                    <h5 className="accommodation-cardHorizontal-cantHuespedes-text">
                        <span> <FaHome /> </span> {cantHuespedes} Huespedes
                    </h5>
                    <h5 className="accommodation-cardHorizontal-cantHuespedes-text">
                        <span> <FaStar /> </span> {caracteristicas.map(c => capitalize(c)).join(', ')}
                    </h5>
                </div>
                <div className="accommodation-cardHorizontal-details">
                    <div className="accommodation-cardHorizontal-location">
                        <h5> <span> <FaMapMarkerAlt /> </span> {direccion.calle} {direccion.altura}, {direccion.ciudad.nombre}</h5>
                    </div>
                    <div className="accommodation-cardHorizontal-availability">
                        <h4 className="accommodation-cardHorizontal-price">{handlePrice(moneda)}{precioPorNoche}</h4>
                        <button className="accommodation-cardHorizontal-button" onClick={handleDisponibilidad}>Ver más</button>
                    </div>
                </div>
                
            </div>
        </section>
    )

    else
    return (
        <section className="accommodation-cardHorizontal">
            <div className="accomodation-image-containerHorizontal">
                <AccomodationImage foto={fotos[0]} />
            </div>
            <div className="accommodation-cardHorizontal-info">
                <div className="accommodation-cardHorizontal-name-container">
                    <h4 className="accommodation-cardHorizontal-name">{nombre}</h4>
                    <h5 className="accommodation-cardHorizontal-cantHuespedes-text">
                        <span> <FaHome /> </span> {cantHuespedes} Huespedes
                    </h5>
                    <h5 className="accommodation-cardHorizontal-cantHuespedes-text">
                        <span> <FaStar /> </span> {caracteristicas.join(', ')}
                    </h5>
                </div>
                <div className="accommodation-cardHorizontal-details">
                    <div className="accommodation-cardHorizontal-location">
                        <h5> <span> <FaMapMarkerAlt /> </span> {direccion.calle} {direccion.altura}, {direccion.ciudad.nombre}</h5>
                    </div>
                    <div className="accommodation-cardHorizontal-availability">
                    </div>
                </div>
                <div className="accommodation-cardHorizontal-availability">
                    <h4 className="accommodation-cardHorizontal-price">{handlePrice(moneda)}{precioPorNoche}</h4>
                    <button className="accommodation-cardHorizontal-button" onClick={handleDisponibilidad}>Ver más</button>
                </div>
                
            </div>
        </section>
    )
}
export default AccommodationCardHorizontal