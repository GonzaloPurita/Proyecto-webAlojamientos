import { Carousel, Row, Col } from 'antd';
import {useEffect, useState} from 'react';
import AccomodationCard from '../accommodationCard/AccommodationCard.jsx'
import {getAllAccommodations} from '../../services/accommodationServices.js'
import "./AccomodationCarousel.css"
import alojamientos from '../../mocks/alojamientos.js';
import axios from 'axios';


const slides = [];
for (let i = 0; i < alojamientos.length; i += 4) {
  slides.push(alojamientos.slice(i, i + 4));
}

function AccommodationCarousel({title}) {
    const[alojamientos, setAlojamientos] = useState([]);
    useEffect(() => {
      let alojamientosJSON = getAllAccommodations()
      setAlojamientos(alojamientosJSON)
    }, []);

    return (
      <div className="accommodations-carousel">
        <h2>{title}</h2>
        <Carousel arrows={true}>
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