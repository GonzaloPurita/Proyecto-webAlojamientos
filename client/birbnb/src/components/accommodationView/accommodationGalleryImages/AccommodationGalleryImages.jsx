import { Carousel, Image } from "antd";
import "./AccommodationGalleryImages.css";

function AccommodationGalleryImages({ fotos }) {
  if (!Array.isArray(fotos) || fotos.length === 0) {
    return <div>No hay imágenes para mostrar</div>;
  }

  return (
    <div className="carousel-container">
      <Image.PreviewGroup>
        <Carousel dots autoplay className="carousel">
          {fotos.map((foto, idx) => (
            <div key={idx} className="carousel-slide">
              <Image
                src={foto.path}
                alt={foto.descripcion || `Imagen ${idx + 1}`}
                className="carousel-image"
              />
            </div>
          ))}
        </Carousel>
      </Image.PreviewGroup>
    </div>
  );
}

export default AccommodationGalleryImages;
