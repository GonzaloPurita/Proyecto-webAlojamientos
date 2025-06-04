import "./AccommodationImage.css"

function AccommodationImage({ foto }) {
    const { path, descripcion } = foto
    return (
        <div className="image-container">
            <img className="image" src={path} alt={descripcion} />
        </div>
    )
}

export default AccommodationImage