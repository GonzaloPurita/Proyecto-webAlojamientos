import './ReservaData.css';
import { useContext, useState } from 'react';
import { BookingScreenContext } from '../../screens/bookingScreen/BookingScreen';

function ReservaData() {
  const [huespedes, setHuespedes] = useState(1);
  const [tocado, setTocado] = useState(false);
  const [submited, setSubmited] = useState(false);
  const { handleReservaSubmit, alojamiento } = useContext(BookingScreenContext);
  const [avisoHuespedMaximo, setAvisoHuespedMaximo] = useState(false);

  const handleIncrement = () => {
    if (huespedes < (alojamiento.cantHuespedes || 10)) setHuespedes(huespedes + 1);
    else if (huespedes === alojamiento.cantHuespedes) setAvisoHuespedMaximo(true)
  };

  const handleDecrement = () => {
    if (huespedes > 1) setHuespedes(huespedes - 1);
    if (avisoHuespedMaximo) setAvisoHuespedMaximo(false)
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setTocado(true);
    if (huespedes >= 1 && huespedes <= (alojamiento.huespedes || 10)) {
      handleReservaSubmit({ huespedes });
      setSubmited(true);
    }
  };

  return (
    <form className="usuario-data" onSubmit={handleSubmit} noValidate>
      <h3>Datos de la reserva</h3>
      <div className="intro-ingresoDato">
        <div className="circulo">✔</div>
        <p>
          Selecciona la cantidad de huéspedes <span>*</span>
        </p>
      </div>
      <div className="ingreso-datos-container">
        <div className="cant-huespedes">
          <label>
            Cantidad de huéspedes
            {tocado &&
              (huespedes < 1 || huespedes > (alojamiento.huespedes || 10)) && (
                <span style={{ color: "red" }}>*</span>
              )}
          </label>
          <label>
            {avisoHuespedMaximo &&
              (
                <span style={{ color: "red" }}>El alojamiento acepta como maximo {alojamiento.cantHuespedes} huespedes</span>
              )}
          </label>
          <div className="contenedor-contador-huespedes">
            <div className="contador-huespedes">
              <button
                type="button"
                className="boton-contador"
                onClick={handleDecrement}
                disabled={huespedes <= 1}
              >
                -
              </button>
              <span className="valor-huespedes">{huespedes}</span>
              <button
                type="button"
                className="boton-contador"
                onClick={handleIncrement}
                disabled={huespedes >= (alojamiento.huespedes || 10)}
              >
                +
              </button>
            </div>
            {tocado &&
              (huespedes < 1 || huespedes > (alojamiento.huespedes || 10)) && (
                <span style={{ color: "red", fontSize: "13px" }}>
                  Debe seleccionar al menos 1 huésped y no más de{" "}
                  {alojamiento.huespedes || 10}
                </span>
              )}
          </div>
        </div>
      </div>
      {!submited && (
        <button type="submit" className="boton-reservar">
          Reservar
        </button>
      )}
    </form>
  );
}

export default ReservaData;