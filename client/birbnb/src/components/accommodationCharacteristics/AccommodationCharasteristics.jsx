import { FaSwimmingPool, FaPaw, FaCar, FaWifi } from "react-icons/fa"
import "./AccommodationCharasteristics.css"

const iconosCaracteristicas = {
  "wifi": FaWifi,
  "estacionamiento": FaCar,
  "mascotas permitidas": FaPaw,
  "piscina": FaSwimmingPool
};

function AccommodationCharasteristics({ caracteristicas }) {
  const capitalize = (str) => str.charAt(0).toUpperCase() + str.slice(1);

  return (
    <div className="accommodation-card-characteristics">
      {caracteristicas?.map((caracteristica, index) => {
        const key = caracteristica.toLowerCase();
        const Icon = iconosCaracteristicas[key];

        return (
          <div key={index} className="characteristic">
            <h6>
              {Icon && <span><Icon /></span>} {capitalize(caracteristica)}
            </h6>
          </div>
        );
      })}
    </div>
  );
}

export default AccommodationCharasteristics