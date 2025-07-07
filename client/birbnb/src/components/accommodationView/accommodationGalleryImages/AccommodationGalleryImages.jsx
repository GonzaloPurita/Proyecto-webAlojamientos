import { Carousel, Image } from "antd";
import "./AccommodationGalleryImages.css";

function AccommodationGalleryImages({ fotos }) {
  if (!Array.isArray(fotos) || fotos.length === 0) {
    return <div>No hay imágenes para mostrar</div>;
  }

  return (
    <div className="imageWrapper">
      <Image className="image"
        src={fotos[0].path}
        alt={fotos[0].descripcion}
      />
    </div>
  );
}


export default AccommodationGalleryImages;


/*function AccommodationGalleryImages({ fotos }) {
  return (
    <div className="gallery-contain">
      {fotos.map((foto, index) => (
        <Image className="image" key={index}
          src={foto.path}
          alt={foto.descripcion}
        />
      ))}
    </div>
  )
}*/