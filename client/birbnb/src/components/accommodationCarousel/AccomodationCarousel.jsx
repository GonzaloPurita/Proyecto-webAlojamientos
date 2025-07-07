import { Carousel, Row, Col } from 'antd';
import AccomodationCard from '../accommodationCard/AccommodationCard.jsx'
import "./AccomodationCarousel.css"
import alojamientos from '../../mocks/alojamientos.js';
import { getAllAccommodations } from '../../services/accommodationServices.js';
import { useEffect, useState } from 'react';
import { useFiltrosContext } from '../../store/FiltrosContext.jsx';
import ListVerticalSkeleton from '../loadingWrapper/AccommodationVerticalSkeleton.jsx';
import { useLocation } from "react-router-dom";

function AccommodationCarousel({title, fetchAlojamientos}) {
  const[alojamientos, setAlojamientos] = useState([]);
  const location = useLocation();

  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const findData = async () => {
      setLoading(true);
      const alojamientos = await fetchAlojamientos();
      setAlojamientos(alojamientos);
      setLoading(false);
  };

    findData();
  }, [location.pathname]);

  const popularAccommodations = () => {
    return [...alojamientos].sort((a1, a2) => a1.reservas.length - a2.reservas.length)
                .slice(0, 12)
  }

  const slides = [];
  const populares = popularAccommodations();
  for (let i = 0; i < populares.length; i += 4) {
    slides.push(populares.slice(i, i + 4));
  }

  return (
    <div className="accommodations-carousel">
      <h2>{title}</h2>
      {loading ? 
      (<ListVerticalSkeleton cant={4}/>)
      :
        (<Carousel arrows={true} autoplay={false} autoplaySpeed={3000}>
          {slides.map((grupo, index) => (
            <div key={index} className="accommodations-group">
              <Row gutter={5} justify="center" align="stretch">
                {grupo.map((alojamiento, idx) => (
                <Col
                  key={idx}
                  span={5}
                  style={{ display: 'flex', justifyContent: 'center' }}
                >
                    <AccomodationCard alojamiento={alojamiento} />
                  </Col>
                ))}
              </Row>
            </div>
          ))}
        </Carousel>)
      }
    </div>
)
}

export default AccommodationCarousel