import './PasosReserva.css';

function PasosReserva() {
  return (
    <div className="pasos-reserva">
      <div className="paso completado">
        <div className="circulo">✔</div>
        <span className="texto">Tu selección</span>
      </div>
      <div className="linea" />
      <div className="paso actual">
        <div className="circulo">2</div>
        <span className="texto">Tus datos</span>
      </div>
      <div className="linea" />
      <div className="paso pendiente">
        <div className="circulo">3</div>
        <span className="texto">Terminar reserva</span>
      </div>
    </div>
  );
}

export default PasosReserva;