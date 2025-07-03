import mapboxgl from "mapbox-gl";
import "./AccommodationMap.css"; 
import { useEffect, useState, useRef } from "react";

mapboxgl.accessToken = 'pk.eyJ1Ijoib3NvZWYiLCJhIjoiY21icGZuOTY4MDRibzJrcTQ0dzZjY2FrZyJ9.EP9fmcdY71yIew2yVbw3Jw' ;

const AccommodationMap = ({alojamientos}) => {
  const mapContainer = useRef(null);
  const map = useRef(null);
  const [markers, setMarkers] = useState([]);

  useEffect(() => {
    if (map.current) return;

    map.current = new mapboxgl.Map({
      container: mapContainer.current,
      style: 'mapbox://styles/mapbox/streets-v12',
      center: [-58.3816, -34.6037], // nos posicionamos en bs as aprox
      zoom: 5,
      attributionControl: false // para sacar la marca de agua
    });
  }, []);

  useEffect(() => {
    if(!map.current) return // Si no está, arafue los marcadores

    markers.forEach((marker) => marker.remove());
    setMarkers([]); // sacamos todos los marcadores cada vez q cambian los alojamientos

    const nuevosMarkers = alojamientos
        .map(alojamiento => {
            const marker = new mapboxgl.Marker()
                .setLngLat([alojamiento.direccion.longitud, alojamiento.direccion.latitud])
                .setPopup(new mapboxgl.Popup().setText(alojamiento.nombre || "Alojamiento"))
                .addTo(map.current)
            return marker
        })
    setMarkers(nuevosMarkers)
  }, [alojamientos])

  return <div ref={mapContainer} className="map-container" />;
};

export default AccommodationMap;