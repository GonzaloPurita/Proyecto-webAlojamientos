import './PublishAccommodations.css';
import { useState } from 'react';
import { useMisAlojamientosContext } from '../../store/MisAlojamientosContext.jsx';
import { useAuthContext } from '../../context/authContext/AuthContext.jsx';

function PublishAccommodations() {
  const [nombre, setNombre] = useState('');
  const [descripcion, setDescripcion] = useState('');
  const [direccion, setDireccion] = useState('');
  const [precioPorNoche, setPrecioPorNoche] = useState('');
  const [moneda, setMoneda] = useState("USD");
  const [cantHuespedes, setCantHuespedes] = useState(''); 
  const [caracteristicas, setCaracteristicas] = useState([]); 
  
  const { cargarAlojamientos } = useMisAlojamientosContext();
  const { user } = useAuthContext();

  const opcionesCaracteristicas = ['Wifi', 'Piscina', 'Mascotas Permitidas', 'Estacionamiento'];

  const handleCaracteristicaChange = (caracteristica) => {
    setCaracteristicas(prev => 
      prev.includes(caracteristica) 
        ? prev.filter(c => c !== caracteristica)
        : [...prev, caracteristica]
    );
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (nombre && direccion && precioPorNoche) {
      const nuevoAlojamiento = {
        nombre,
        descripcion,
        direccion,
        anfitrion: user.id, // no me acuerdo si estaba embebido
        precioPorNoche: parseFloat(precioPorNoche), // de String a float
        moneda,
        cantHuespedes: parseInt(cantHuespedes), // de String a int
        caracteristicas,
      };
      
      cargarAlojamientos(nuevoAlojamiento);
      
      // para limpiar el formulario
      setNombre('');
      setDireccion('');
      setPrecioPorNoche('');
      setCantHuespedes('');
      setCaracteristicas([]);
      
      alert('¡Alojamiento publicado!');
    }
  };

  return (
    <div className="publish-container">
      <h2>Publicar Alojamiento</h2>
      
      <form onSubmit={handleSubmit} className="publish-form">
        <div>
          <label>Nombre del Alojamiento:</label>
          <input
            type="text"
            value={nombre}
            onChange={(e) => setNombre(e.target.value)}
            placeholder="Casa de campo..."
            required
          />
        </div>

        <div>
          <label>Descripcion del Alojamiento:</label>
          <input
            type="text"
            value={descripcion}
            onChange={(e) => setDescripcion(e.target.value)}
            placeholder="Lugar ideal para..."
            required
          />
        </div>

        <div>
          <label>Dirección:</label>
          <input
            type="text"
            value={direccion}
            onChange={(e) => setDireccion(e.target.value)}
            placeholder="Av. Corrientes 1234"
            required
          />
        </div>

        <div className="precio-container">
          <div className="precio-field">
            <label>Precio por Noche:</label>
            <input
              type="number"
              value={precioPorNoche}
              onChange={(e) => setPrecioPorNoche(e.target.value)}
              placeholder="$50"
              min="10"
              required
            />
          </div>

          <div className="moneda-field">
            <label>Moneda:</label>
            <select value={moneda} onChange={(e) => setMoneda(e.target.value)}>
              <option value="USD">Dólar (USD)</option>
              <option value="ARS">Peso Argentino (ARS)</option>
              <option value="BRL">Real Brasileño (BRL)</option>
            </select>
          </div>
        </div>

        <div>
            <label>Cantidad Máxima de Huespedes:</label>
            <input
              type="number"
              value={cantHuespedes}
              onChange={(e) => setCantHuespedes(e.target.value)}
              placeholder="4"
              min="1"
              required
            />
        </div>

        <div>
          <label>Características del Alojamiento:</label>
          <div className="caracteristicas-container">
            {opcionesCaracteristicas.map(caracteristica => (
              <label key={caracteristica} className="caracteristica-checkbox">
                <input
                  type="checkbox"
                  checked={caracteristicas.includes(caracteristica)}
                  onChange={() => handleCaracteristicaChange(caracteristica)}
                />
                <span>{caracteristica}</span>
              </label>
            ))}
          </div>
        </div>

        <button type="submit">Publicar</button>
      </form>
    </div>
  );
}

export default PublishAccommodations;