import { Carousel, Row, Col } from 'antd';
import AccomodationCard from '../accommodationCard/AccommodationCard.jsx'
import "./AccomodationCarousel.css"
import alojamientos from '../../mocks/alojamientos.js';
import { getAllAccommodations } from '../../services/accommodationServices.js';
import { useEffect, useState } from 'react';


function AccommodationCarousel({title}) {
  const[alojamientos, setAlojamientos] = useState([]);

  useEffect(() => {
    const findData = async () => {
    const alojamientos = await getAllAccommodations()
    setAlojamientos(alojamientos)
  }

    findData();
  }, []);

  const slides = [];
  for (let i = 0; i < alojamientos.length; i += 4) {
    slides.push(alojamientos.slice(i, i + 4));
  }

  return (
    <div className="accommodations-carousel">
      <h2>{title}</h2>
      <Carousel arrows={true} autoplay={true} autoplaySpeed={3000}> {/* preguntar por que avanzar cada vez mas rapido el carousel */}
        {slides.map((grupo, index) => (
          <div key={index} className="accommodations-group">
            <Row gutter={5} justify="center" align="stretch">
              {grupo.map((alojamiento, idx) => (
                <Col key={idx} span={5} style={{ display: 'flex' }}>
                  <AccomodationCard alojamiento={alojamiento} />
                </Col>
              ))}
            </Row>
          </div>
        ))}
      </Carousel>
    </div>
)
}

export default AccommodationCarousel