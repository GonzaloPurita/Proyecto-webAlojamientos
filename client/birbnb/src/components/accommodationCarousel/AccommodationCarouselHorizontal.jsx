import { Carousel } from 'antd';
import AccomodationCardHorizontal from '../accommodationCard/AccommodationCardHorizontal.jsx';
import "./AccommodationCarouselHorizontal.css";
import alojamientos from '../../mocks/alojamientos.js';

const slides = [];
for (let i = 0; i < alojamientos.length; i += 4) {
  slides.push(alojamientos.slice(i, i + 4));
}

function AccommodationCarouselHorizontal() {
    return (
      <div className="accommodations-carouselHorizontal">
        <Carousel>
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
        </Carousel>
      </div>
  )
}

export default AccommodationCarouselHorizontal