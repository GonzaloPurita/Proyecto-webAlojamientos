import './ReservaData.css';
import { useState, useEffect } from 'react';
import { useAuthContext } from '../../context/authContext/AuthContext';

function ReservaData({ handleReservaSubmit, alojamiento, cambiandoTipo }) {
  const [huespedes, setHuespedes] = useState(1);
  const [tocado, setTocado] = useState(false);
  const [submited, setSubmited] = useState(false);
  const { user } = useAuthContext();
  const [avisoHuespedMaximo, setAvisoHuespedMaximo] = useState(false);

  // Resetear el estado submited cuando el usuario cambie de tipo a huésped
  useEffect(() => {
    if (user && user.tipo === 'huesped' && submited) {
      setSubmited(false);
    }
  }, [user, submited]); // Depende del usuario y del estado submited

  const handleIncrement = () => {
    if (huespedes < (alojamiento.cantHuespedes || 10)) setHuespedes(huespedes + 1);
    else if (huespedes === alojamiento.cantHuespedes) setAvisoHuespedMaximo(true)
  };

  const handleDecrement = () => {
    if (huespedes > 1) setHuespedes(huespedes - 1);
    if (avisoHuespedMaximo) setAvisoHuespedMaximo(false)
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setTocado(true);
    if (huespedes >= 1 && huespedes <= (alojamiento.huespedes || 10)) {
      const resultado = await handleReservaSubmit(huespedes);
      // Solo marcar como enviado si la reserva fue exitosa
      if (resultado === 'reserva_exitosa') {
        setSubmited(true);
      }
    }
  };

  return (
    <form className="usuario-data" onSubmit={handleSubmit} noValidate>
      <h3>Datos de la reserva</h3>
      <div className="intro-ingresoDato">
        <div className="circulo">✔</div>
        <p>
          Selecciona la cantidad de huéspedes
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
        <button 
          type="submit" 
          className="boton-reservar"
          disabled={cambiandoTipo}
        >
          {cambiandoTipo ? 'Cambiando tipo de usuario...' : 'Reservar'}
        </button>
      )}
    </form>
  );
}

export default ReservaData;