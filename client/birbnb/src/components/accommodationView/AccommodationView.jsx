import "./AccommodationView.css"
import Accommodationcarousel from "../accommodationCarousel/AccomodationCarousel.jsx"
import AccommodationCarouselHorizontal from "../accommodationCarousel/AccommodationCarouselHorizontal.jsx"
import AccommodationCharasteristics from "../accommodationCharacteristics/AccommodationCharasteristics.jsx"
import AccommodationGalleryImages from "./accommodationGalleryImages/AccommodationGalleryImages.jsx"
import AccommodationBookingBoton from "./accommodationBookingBoton/AccommodationBookingBoton.jsx"
import { FaMapMarkerAlt } from "react-icons/fa"
import { getAccommodationById } from '../../services/accommodationServices.js';
import { useEffect, useState } from "react";
import LoadingWrapper from "../loadingWrapper/LoadingWrapper.jsx"
import { getAllAccommodations, getRelatedAccommodations } from "../../services/accommodationServices.js";


function AccommodationView({ id }) {
    const [alojamiento, setAlojamiento] = useState(null);
    const [cambioResolucion, setcambioResolucion] = useState(false);
    const [relatedAccommodations, setRelatedAccommodations] = useState([])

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

    useEffect(() => {
        async function fetchAlojamiento() {
            const data = await getAccommodationById(id);
            setAlojamiento(data);
        }
        fetchAlojamiento();
    }, [id]);

    useEffect(() => {
        if(!alojamiento) return
        async function fetchRelatedAccommodations() {
            const data = await getRelatedAccommodations({caracteristicasAny: alojamiento.caracteristicas})
            console.log(data)
            setRelatedAccommodations(data)
        }
        fetchRelatedAccommodations()
    }, [alojamiento])

    if (!alojamiento) return <div><LoadingWrapper mensaje="Cargando el alojamiento"></LoadingWrapper></div>;
    const { nombre, descripcion, direccion, caracteristicas, fotos } = alojamiento;

    console.log(relatedAccommodations)

    if(!cambioResolucion) 
    return (
        <div className="accommodation-view">
            <div className="accommodation-center-block">
                <div className="acommodation-view-fistInfo">
                    <h2 className="accommodation-name">{nombre}</h2>
                    <div className="accommodation-view-location">
                        <h5>
                          <FaMapMarkerAlt />{" "}
                          {direccion?.calle} {direccion?.altura}, {direccion?.ciudad?.nombre}
                          </h5>
                    </div>
                </div>
                <div className="accommodation-main">
                    <div className="accommodation-left">
                        <AccommodationGalleryImages fotos={fotos} />
                        <div className="accommodation-description">
                            <h3 className="accommodation-title-description">Descripción</h3>
                            <p>{descripcion}</p>
                        </div>
                    </div>
                    <div className="accommodation-right">
                        <AccommodationBookingBoton alojamiento={alojamiento} />
                        <div className="charasteristics-box">
                            <h4>Características</h4>
                            <AccommodationCharasteristics caracteristicas={caracteristicas} />
                        </div>
                    </div>
                </div>
            </div>
            
            <div className= "myAccommodation-carousel">
                <hr className="division-line" />
                <div className="carrousel">
                    <Accommodationcarousel title="Búsquedas con tus mismos intereses" fetchAlojamientos={getRelatedAccommodations}/>
                </div>
            </div>
        </div>
    ) 
    else
    return (
        <div className="accommodation-view">
            <div className="accommodation-center-block">
                <div className="acommodation-view-fistInfo">
                    <h2 className="accommodation-name">{nombre}</h2>
                    <div className="accommodation-view-location">
                        <h5>
                          <FaMapMarkerAlt />{" "}
                          {direccion?.calle} {direccion?.altura}, {direccion?.ciudad?.nombre}
                          </h5>
                    </div>
                </div>
                <div className="accommodation-main">
                    <div className="accommodation-left">
                        <AccommodationGalleryImages fotos={fotos} />
                        <div className="accommodation-description">
                            <h3 className="accommodation-title-description">Descripción</h3>
                            <p>{descripcion}</p>
                        </div>
                    </div>
                    <div className="accommodation-right">
                        <AccommodationBookingBoton alojamiento={alojamiento} />
                        <div className="charasteristics-box">
                            <h4>Características</h4>
                            <AccommodationCharasteristics caracteristicas={caracteristicas} />
                        </div>
                    </div>
                </div>
            </div>
            
            <div className= "myAccommodation-carousel">
                <hr className="division-line" />
                <div className="carrousel">
                    <AccommodationCarouselHorizontal alojamientos={relatedAccommodations}/>
                </div>
            </div>
        </div>
    )
}

export default AccommodationView