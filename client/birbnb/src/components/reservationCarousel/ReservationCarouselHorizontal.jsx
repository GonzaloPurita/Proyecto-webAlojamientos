import { Carousel } from 'antd';
import ReservationCardHorizontal from '../reservationCard/ReservationCardHorizontal.jsx'
import "./reservationCarouselHorizontal.css";

function reservationCarouselHorizontal({alojamientos}) {
  const slides = [];
  for (let i = 0; i < alojamientos.length; i += 4) {
    slides.push(alojamientos.slice(i, i + 4));
  }
  return (
      <div className="reservations-carouselHorizontal">
        <Carousel>
          {slides.map((grupo, index) => (
            <div className="reservationHorizontal-column-container" key={index}>
              <div className="reservationHorizontal-column">
                {grupo.map((alojamiento, idx) => (
                  <div key={idx} className="reservation-item">
                    <ReservationCardHorizontal alojamiento={alojamiento} />
                  </div>
                ))}
              </div>
            </div>
          ))}
        </Carousel>
      </div>
  )
}

export default reservationCarouselHorizontal