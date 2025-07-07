import React, { useEffect } from "react";
import { MapContainer, TileLayer, Marker, Popup, useMap } from "react-leaflet";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import "./AccommodationMap.css"; // Asegurate de importar tu CSS
import AccommodationCard from "../../accommodationCard/AccommodationCard";

// Fix para los íconos de marker
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: require("leaflet/dist/images/marker-icon-2x.png"),
  iconUrl: require("leaflet/dist/images/marker-icon.png"),
  shadowUrl: require("leaflet/dist/images/marker-shadow.png"),
});

const MapAutoCenter = ({ alojamientos }) => {
  const map = useMap();

  useEffect(() => {
    if (alojamientos.length > 0) {
      const bounds = alojamientos.map(a => [
        a.direccion.latitud,
        a.direccion.longitud
      ]);
      map.fitBounds(bounds);
    }
  }, [alojamientos, map]);

  return null;
};

const AccommodationMap = ({ alojamientos }) => {
  const centroInicial = alojamientos.length > 0
    ? [alojamientos[0].direccion.latitud, alojamientos[0].direccion.longitud]
    : [-34.6037, -58.3816]; // fallback: Buenos Aires

  return (
    <div className="map-container">
      <MapContainer   
        center={centroInicial}
        zoom={13}
        style={{ height: "100%", width: "100%" }}
        minZoom={2}
        maxBounds={[
          [-90, -180],
          [90, 180],
        ]}
        maxBoundsViscosity={1.0}>
          
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/">OpenStreetMap</a>'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        <MapAutoCenter alojamientos={alojamientos} />
        {alojamientos.map((alojamiento, idx) => (
          <Marker
            key={idx}
            position={[alojamiento.direccion.latitud, alojamiento.direccion.longitud]}
          >
            {/* <Popup>{alojamiento.nombre || "Alojamiento"}</Popup> */}
            <Popup>{<AccommodationCard alojamiento={alojamiento}></AccommodationCard> || "Alojamiento"}</Popup>
          </Marker>
        ))}
      </MapContainer>
    </div>
  );
}
export default AccommodationMap;
