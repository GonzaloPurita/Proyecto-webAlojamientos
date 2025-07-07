import "./HomeScreen.css";
import HomeSearch from "../homeSearch/HomeSearch.jsx";
import AccomodationCarousel from "../accommodationCarousel/AccomodationCarousel.jsx";
import AccommodationCarouselHorizontal from "../accommodationCarousel/AccommodationCarouselHorizontal.jsx";
import { getAllAccommodations, getWeekendAccommodations} from "../../services/accommodationServices.js";
import { useEffect, useState, useContext } from "react";
import { useFiltrosContext } from '../../store/FiltrosContext.jsx';

function HomeScreen() {
  const [cambioResolucion, setcambioResolucion] = useState(false);
  const [alojamientos, setAlojamientos] = useState([]);

  useEffect(() => {
      const findData = async () => {
      const as = await getAllAccommodations()
      setAlojamientos(as)
    }
      findData();
    }, []);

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

  return (
    <>
      {!cambioResolucion && (<div className="home-screen">
        <HomeSearch />
        <AccomodationCarousel title="Destinos populares" fetchAlojamientos={getAllAccommodations}/>
        <AccomodationCarousel title="Escapadas de fin de semana" fetchAlojamientos={getWeekendAccommodations}/>
      </div>)}
      {cambioResolucion && (<div className="home-screen">
        <HomeSearch />
        <h3>Para ti</h3>
        <div className="carousel-container">
          <AccommodationCarouselHorizontal alojamientos={alojamientos}/>
        </div>
      </div>)}
    </>
  )
}

export default HomeScreen;
