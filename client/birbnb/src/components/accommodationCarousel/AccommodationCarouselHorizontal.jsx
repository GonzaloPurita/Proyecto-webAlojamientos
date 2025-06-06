import { Carousel } from 'antd';
import AccomodationCardHorizontal from '../accommodationCard/AccommodationCardHorizontal.jsx';
import "./AccommodationCarouselHorizontal.css";

function AccommodationCarouselHorizontal({alojamientos}) {
  const slides = [];
  for (let i = 0; i < alojamientos.length; i += 4) {
    slides.push(alojamientos.slice(i, i + 4));
  }
  console.log("DEBUG alojamientos")
  console.log(alojamientos)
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