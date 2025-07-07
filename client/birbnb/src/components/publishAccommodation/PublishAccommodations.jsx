import './PublishAccommodations.css';
import { useState } from 'react';
import { useMisAlojamientosContext } from '../../store/MisAlojamientosContext.jsx';
import { useAuthContext } from '../../context/authContext/AuthContext.jsx';
import { Upload, message } from 'antd';
import { Button } from 'antd';
import { UploadOutlined } from '@ant-design/icons';
import { PlusOutlined } from '@ant-design/icons';
import { postAlojamiento } from '../../services/accommodationServices.js';
import Swal from "sweetalert2";

function PublishAccommodations() {
  const [nombre, setNombre] = useState('');
  const [descripcion, setDescripcion] = useState('');
  const [precioPorNoche, setPrecioPorNoche] = useState('');
  const [moneda, setMoneda] = useState("dolar");
  const [cantHuespedes, setCantHuespedes] = useState('');
  const [caracteristicas, setCaracteristicas] = useState([]);
  const [imagenes, setImagenes] = useState([]);
  const [calle, setCalle] = useState("")
  const [altura, setAltura] = useState("")
  const [ciudad, setCiudad] = useState("")
  const [pais, setPais] = useState("")

  const { cargarAlojamientos } = useMisAlojamientosContext();
  const { user } = useAuthContext();

  const opcionesCaracteristicas = ['Wifi', 'Piscina', 'Mascotas Permitidas', 'Estacionamiento'];

  const handleCaracteristicaChange = (caracteristica) => {
    setCaracteristicas(prev =>
      prev.includes(caracteristica) ? prev.filter(c => c !== caracteristica) : [...prev, caracteristica]
    );
  };

  const handleImageChange = ({ fileList }) => {
    setImagenes(fileList || []);

  };

  const beforeUpload = (imagen) => {
    const esPng = imagen.type === 'image/png';
    if (!esPng) {
      message.error('Solo puedes subir archivos JPG/PNG!'); // como un alert de Ant
    }

    const tamañoImagen = imagen.size / 1024 / 1024; // En Mb
    if (tamañoImagen > 2) {
      message.error('La imagen debe ser menor a 2MB!');
    }
    return false; // Evita la subida automática
  };

  const uploadButton = (
    <div>
      <PlusOutlined />
      <div style={{ marginTop: 8 }}>Subir Imagen</div>
    </div>
  );

  const handleSubmit = (e) => {
    e.preventDefault();

    if (nombre && calle && altura && pais && ciudad && precioPorNoche) {


      const nuevoAlojamiento = {
        nombre,
        descripcion,
        direccion: {
          calle,
          altura,
          ciudad: {
            nombre: ciudad,
            pais: { nombre: pais }
          }
        },
        anfitrion: user.id,
        precioPorNoche: parseInt(precioPorNoche),
        moneda,
        cantHuespedes: parseInt(cantHuespedes),
        caracteristicas: caracteristicas.map(c => c.toLowerCase()),
        fotos: []
      }
      console.log("este es el alojamiento que guarda en el context")
      console.log(nuevoAlojamiento)
      postAlojamiento(nuevoAlojamiento)
      cargarAlojamientos(nuevoAlojamiento);

      // para limpiar el formulario
      setNombre('');
      setDescripcion('');
      setCalle('');
      setAltura('');
      setCiudad('');
      setPais('');
      setPrecioPorNoche('');
      setCantHuespedes('');
      setCaracteristicas([]);
      setImagenes([]);

      Swal.fire({
        icon: 'success',
        title: '¡Alojamiento publicado!',
        text: 'Gracias por confiar en nosotros',
        confirmButtonColor: '#003580',
      });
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

        <div className='calle-altura'>
          <div className='calle'>
            <label>Calle:</label>
            <input
              type="text"
              value={calle}
              onChange={(e) => setCalle(e.target.value)}
              placeholder="Av. Corrientes"
              required            
            />
          </div>
          <div className='calle'>
            <label>Altura:</label>
            <input
              type="text"
              value={altura}
              onChange={(e) => setAltura(e.target.value)}
              placeholder="123"
              required 
              onKeyDown={(e) => {
                  const allowedKeys = ['Backspace', 'Tab', 'ArrowLeft', 'ArrowRight', 'Delete'];
                  const isNumberKey = /^[0-9]$/.test(e.key);

                if (!isNumberKey && !allowedKeys.includes(e.key)) {
                    e.preventDefault();
                  }
                }}
                onPaste={(e) => {
                  const paste = (e.clipboardData || window.clipboardData).getData('text');
                if (!/^\d+$/.test(paste)) {
                    e.preventDefault(); 
                }
                }}   
            />
          </div>
        </div>

        <div>
          <label>Ciudad:</label>
          <input
            type="text"
            value={ciudad}
            onChange={(e) => setCiudad(e.target.value)}
            placeholder="Cordoba"
            required
          />
        </div>

        <div>
          <label>Pais:</label>
          <input
            type="text"
            value={pais}
            onChange={(e) => setPais(e.target.value)}
            placeholder="Argentina"
            required
            onKeyDown={(e) => {
              const allowedKeys = ['Backspace', 'Tab', 'ArrowLeft', 'ArrowRight', 'Delete'];
              const isLetterOrSpace = /^[a-zA-Z ]$/.test(e.key);

              if (!isLetterOrSpace && !allowedKeys.includes(e.key)) {
                e.preventDefault();
              }
            }}
            onPaste={(e) => {
              const paste = (e.clipboardData || window.clipboardData).getData('text');
              if (!/^[a-zA-Z ]+$/.test(paste)) {
                e.preventDefault();
              }
            }}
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
              onKeyDown={(e) => {
                const allowedKeys = ['Backspace', 'Tab', 'ArrowLeft', 'ArrowRight', 'Delete'];
                const isLetterOrSpace = /^[a-zA-Z ]$/.test(e.key);

                if (!isLetterOrSpace && allowedKeys.includes(e.key)) {
                  e.preventDefault();
                }
              }}
              onPaste={(e) => {
                const paste = (e.clipboardData || window.clipboardData).getData('text');
                if (!/^[a-zA-Z ]+$/.test(paste)) {
                  e.preventDefault();
                }
              }}                   
            />
          </div>

          <div className="moneda-field">
            <label>Moneda:</label>
            <select value={moneda} onChange={(e) => setMoneda(e.target.value)}>
              <option value="dolar">Dólar (USD)</option>
              <option value="peso">Peso Argentino (ARS)</option>
              <option value="real">Real Brasileño (BRL)</option>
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
            onKeyDown={(e) => {
              const allowedKeys = ['Backspace', 'Tab', 'ArrowLeft', 'ArrowRight', 'Delete'];
              const isLetterOrSpace = /^[a-zA-Z ]$/.test(e.key);

              if (!isLetterOrSpace && allowedKeys.includes(e.key)) {
                e.preventDefault();
              }
            }}
            onPaste={(e) => {
              const paste = (e.clipboardData || window.clipboardData).getData('text');
              if (!/^[a-zA-Z ]+$/.test(paste)) {
                e.preventDefault();
              }
            }}     
          />
        </div>

        <div>
          <label>Características del Alojamiento:</label>
          <div className="caracteristicas-container">
            {opcionesCaracteristicas.map(caracteristica => (
              <div key={caracteristica} className="caracteristica-checkbox">
                <input
                  type="checkbox"
                  checked={caracteristicas.includes(caracteristica)}
                  onChange={() => handleCaracteristicaChange(caracteristica)}
                />
                <span>{caracteristica}</span>
              </div>
            ))}
          </div>
        </div>

        <div>
          <label>Imágenes del Alojamiento:</label>
          <Upload
            listType="picture-card" // le doy un estilo de Ant
            fileList={imagenes}
            onChange={handleImageChange}
            beforeUpload={beforeUpload} // validaciones que se hacen antes q se añada la imagen a la lista
            multiple={true} // permuite subir varias imágenes
            accept="image/*" // es para q solo acepte imágenes
            className="upload-container"
          >
            {(imagenes?.length || 0) >= 8 ? null : uploadButton} {/* se oculta el boton si hay mas de 8 imagenes */}
          </Upload>
          <p style={{ color: '#666', fontSize: '14px', marginTop: '8px' }}>
            Puedes subir hasta 8 imágenes (JPG/PNG, máx. 2MB cada una)
          </p>
        </div>

        <button type="submit">Publicar</button>
      </form>
    </div>
  );
}

export default PublishAccommodations;