import './PublishAccommodations.css';
import { useState } from 'react';
import { useMisAlojamientosContext } from '../../store/MisAlojamientosContext.jsx';
import { useAuthContext } from '../../context/authContext/AuthContext.jsx';

function PublishAccommodations() {
  const [nombre, setNombre] = useState('');
  const [direccion, setDireccion] = useState('');
  const [precioPorNoche, setPrecioPorNoche] = useState('');
  
  const { cargarAlojamientos } = useMisAlojamientosContext();
  const { user } = useAuthContext();

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (nombre && direccion && precioPorNoche) {
      const nuevoAlojamiento = {
        nombre,
        direccion,
        anfitrion: user.id, // no me acuerdo si estaba embebido
        precioPorNoche: parseFloat(precioPorNoche) // de String a numero
      };
      
      cargarAlojamientos(nuevoAlojamiento);
      
      // para limpiar el formulario
      setNombre('');
      setDireccion('');
      setPrecioPorNoche('');
      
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
          <label>Dirección:</label>
          <input
            type="text"
            value={direccion}
            onChange={(e) => setDireccion(e.target.value)}
            placeholder="Av. Corrientes 1234"
            required
          />
        </div>

        <div>
          <label>Precio por Noche:</label>
          <input
            type="number"
            value={precioPorNoche}
            onChange={(e) => setPrecioPorNoche(e.target.value)}
            placeholder="$50"
            min="1"
            required
          />
        </div>

        <button type="submit">Publicar</button>
      </form>
    </div>
  );
}

export default PublishAccommodations;