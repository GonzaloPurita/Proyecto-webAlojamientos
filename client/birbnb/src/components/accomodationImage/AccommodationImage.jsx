import "./AccommodationImage.css";

function AccommodationImage({ foto }) {
  if (!foto) return null; // si no hay foto, no renderiza nada

  const { path, descripcion } = foto;

  return (
    <div className="image-container">
      <img className="image" src={path} alt={descripcion || "Imagen del alojamiento"} />
    </div>
  );
}

export default AccommodationImage;
