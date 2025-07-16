import { Carousel } from 'antd';
import AccomodationCardHorizontal from '../accommodationCard/AccommodationCardHorizontal.jsx';
import "./AccommodationCarouselHorizontal.css";
import { useFiltrosContext } from '../../store/FiltrosContext.jsx';
import ListaSkeletons from '../loadingWrapper/AccommodationSkeleton.jsx';

function AccommodationCarouselHorizontal({alojamientos}) {
  const { isLoading } = useFiltrosContext()
  const slides = [];
  for (let i = 0; i < alojamientos.length; i += 4) {
    slides.push(alojamientos.slice(i, i + 4));
  }

  return (
      <div className="accommodations-carouselHorizontal">
        {isLoading? 
        (<ListaSkeletons/>)
        :(<Carousel autoplay={true} autoplaySpeed={5000}>
          {slides.map((grupo, index) => (
            <div className="accomodationHorizontal-column-container" key={index}>
              <div className="accommodationHorizontal-column">
                {grupo.map((alojamiento, idx) => (
                  <div key={idx} className="accommodation-item">
                    <AccomodationCardHorizontal alojamiento={alojamiento} />
                  </div>
                ))}
              </div>
            </div>
          ))}
        </Carousel>)}
      </div>
  )
}

export default AccommodationCarouselHorizontal