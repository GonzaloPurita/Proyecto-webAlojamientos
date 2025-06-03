function AccommodationCharasteristics({ caracteristicas }) {

    return (
        <>
            {caracteristicas.map((caracteristica) => (
                caracteristicaToDiv(caracteristica)
            ))}
        </>
    );
}

function caracteristicaToDiv(caracteristica) {
    if (caracteristica == 'wifi')
        return (
            <div className="characteristic">
                < i class='bx  bx-wifi-2'></i>
                <h6>Wifi</h6>
            </div>
        );
    if (caracteristica == "estacionamiento") {
        return (
            <div className="characteristic" >
                < i class='bx  bx-car' ></i>
                <h6>Estacionamiento</h6>
            </div >
        );
    }
    if (caracteristica == 'mascotas permitidas') {
        return (
            <div className="characteristic">
                < i class='bx  bx-car' ></i>
                <h6>Mascotas Permitidas</h6>
            </div>
        );
    }
    if (caracteristica == 'piscina') {
        return (
            <div className="characteristic">
                < i class='bx  bx-water'> </i>
                <h6>Piscina</h6>
            </div>
        );
    }
}

export default AccommodationCharasteristics