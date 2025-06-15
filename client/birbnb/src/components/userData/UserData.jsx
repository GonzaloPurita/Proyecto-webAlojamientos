import './UserData.css';
import { useState } from 'react';

function UserData() {
  const [formData, setFormData] = useState({
    nombre: '',
    apellido: '',
    email: '',
  });

  const [errors, setErrors] = useState({});

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData({
      ...formData,
      [name]: value,
    });

    // Sacar error si el campo se completa correctamente
    setErrors((prev) => ({
      ...prev,
      [name]: '',
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const newErrors = {};

    if (!formData.nombre.trim()) newErrors.nombre = 'required';
    if (!formData.apellido.trim()) newErrors.apellido = 'required';
    if (!formData.email.trim()) {
      newErrors.email = 'required';
    } else if (!emailRegex.test(formData.email)) {
      newErrors.email = 'invalid';
    }

    setErrors(newErrors);

    if (Object.keys(newErrors).length === 0) {
      console.log('Formulario enviado', formData);
    }
  };

  return (
    <form className="usuario-data" onSubmit={handleSubmit} noValidate>
      <h3>Introduce tus datos</h3>

      <div className="intro-ingresoDato">
        <div className="circulo">✔</div>
        <p>
          ¡Ya casi estás! Solo tienes que rellenar los campos marcados con <span>*</span>
        </p>
      </div>

      <div className="ingreso-datos-container">
        <div className="data-nombreYapellido">
          <div className="data-nombre">
            <label>
              Nombre {errors.nombre && <span style={{ color: 'red' }}>*</span>}
            </label>
            <input
              type="text"
              name="nombre"
              value={formData.nombre}
              onChange={handleChange}
              className={errors.nombre ? 'input-error' : ''}
            />
          </div>

          <div className="data-apellido">
            <label>
              Apellido {errors.apellido && <span style={{ color: 'red' }}>*</span>}
            </label>
            <input
              type="text"
              name="apellido"
              value={formData.apellido}
              onChange={handleChange}
              className={errors.apellido ? 'input-error' : ''}
            />
          </div>
        </div>

        <div className="data-email">
          <label>
            Email {' '}
            {errors.email && (
              <span style={{ color: 'red' }}>
                * {errors.email === 'invalid' ? 'Ingrese un email válido' : ''}
              </span>
            )}
          </label>
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            className={errors.email ? 'input-error' : ''}
          />
          <p>El e-mail de confirmación se enviará a esta dirección</p>
        </div>
      </div>

      <button type="submit" className="boton-reserva">
        Reservar
      </button>
    </form>
  );
}

export default UserData;
