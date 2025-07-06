import './PasosReserva.css';
import { useAuthContext } from '../../context/authContext/AuthContext';

function PasosReserva() {
  const { user } = useAuthContext();
  const datosUsuarioConfirmados = user !== null; // me fijo si hay un usuario logueado
  return (
    <div className="pasos-reserva">
      <div className="paso completado">
        <div className="circulo">✔</div>
        <span className="texto">Tu selección</span>
      </div>

      <div className="linea" />

      {
        datosUsuarioConfirmados
        ? <div className="paso completado">
            <div className="circulo">✔</div>
            <span className="texto">Tus datos</span>
          </div>
        : <div className="paso actual">
            <div className="circulo">2</div>
            <span className="texto">Tus datos</span>
          </div>
      }

      <div className="linea" />

      {
        datosUsuarioConfirmados
        ? <div className="paso actual">
            <div className="circulo">3</div>
            <span className="texto">Terminar reserva</span>
          </div>
        : <div className="paso pendiente">
            <div className="circulo">3</div>
            <span className="texto">Terminar reserva</span>
          </div>
      }
    </div>
  );
}

export default PasosReserva;