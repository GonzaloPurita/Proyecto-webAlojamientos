import { Carousel, Row, Col } from 'antd';
import ReservationCard from '../reservationCard/ReservationCard.jsx'
import "./ReservationCarousel.css"
import { getAllReservations } from '../../services/reservationServices.js';
import { useEffect, useState } from 'react';


function ReservationCarousel({title}) {
  const[reservas, setReservas] = useState([]);

  useEffect(() => {
    const findData = async () => {
    const reservas = await getAllReservations()
    setReservas(reservas)
  }

    findData();
  }, []);

  const slides = [];
  for (let i = 0; i < reservas.length; i += 4) {
    slides.push(reservas.slice(i, i + 4));
  }

  return (
    <div className="reservations-carousel">
      <h2>{title}</h2>
      <Carousel arrows={true} autoplay={true} autoplaySpeed={3000}>
        {slides.map((grupo, index) => (
          <div key={index} className="reservations-group">
            <Row gutter={5} justify="center" align="stretch">
              {grupo.map((alojamiento, idx) => (
                <Col key={idx} span={5} style={{ display: 'flex' }}>
                  <ReservationCard alojamiento={alojamiento} />
                </Col>
              ))}
            </Row>
          </div>
        ))}
      </Carousel>
    </div>
)
}

export default ReservationCarousel