import './UserData.css';
import { useContext, useState } from 'react';
import { BookingScreenContext } from '../../screens/bookingScreen/BookingScreen';

function UserData() {
  const [formData, setFormData] = useState({
    nombre: '',
    email: '',
  });

  const [errors, setErrors] = useState({});
  const [tocado, setTocado] = useState({ nombre: false, email: false });
  const [submited, setSubmited] = useState(false);
  const { handleFormSubmit, usuario } = useContext(BookingScreenContext);

  let nombreInvalido = tocado.nombre && formData.nombre.trim() === '';
  let emailInvalido = tocado.email && formData.email.trim() === '';

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData({
      ...formData,
      [name]: value,
    });

    setErrors((prev) => ({
      ...prev,
      [name]: '',
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (usuario) {
      console.log(usuario)
      handleFormSubmit(usuario);
      setSubmited(true);
      return;
    }

    const newErrors = {};

    if (!formData.nombre.trim()) {
      newErrors.nombre = 'required';
      setTocado(t => ({ ...t, nombre: true }));
    }
    if (!formData.email.trim()) {
      newErrors.email = 'required';
      setTocado(t => ({ ...t, email: true }));
    } else if (!emailRegex.test(formData.email)) {
      newErrors.email = 'invalid';
    }

    setErrors(newErrors);

    if (Object.keys(newErrors).length === 0) {
      handleFormSubmit(formData);
      setSubmited(true);
    }
  };

  return (
    <form className="usuario-data" onSubmit={handleSubmit} noValidate>
      <h3>Introduce tus datos</h3>

      <div className="intro-ingresoDato">
        {!usuario && (
          <div className="circulo">✔</div>
        )}
        {!usuario && (
          <p>
            ¡Ya casi estás! Solo tienes que rellenar los campos marcados con <span>*</span>
          </p>
        )}
      </div>

      <div className="ingreso-datos-container">
        <div className="data-nombreYapellido">
          <div className="data-nombre">
            <label>
              Nombre {(errors.nombre && <span style={{ color: 'red' }}>*</span>) || (nombreInvalido && <span style={{ color: 'red' }}>*</span>)}
            </label>
            <input
              type="text"
              name="nombre"
              value={usuario ? usuario.nombre : formData.nombre}
              onChange={handleChange}
              onBlur={() => setTocado(t => ({ ...t, nombre: true }))}
              className={errors.nombre ? 'input-error' : ''}
              disabled={!!usuario}
              readOnly={!!usuario}
            />
            {nombreInvalido && (
              <span style={{ color: 'red', fontSize: '13px' }}>Ingrese su nombre</span>
            )}
          </div>
        </div>

        <div className="data-email">
          <label>
            Email{' '}
            {(errors.email && (
              <span style={{ color: 'red' }}>
                * {errors.email === 'invalid' ? 'Ingrese un email válido' : ''}
              </span>
            )) ||
              (emailInvalido && <span style={{ color: 'red' }}>*</span>)
            }
          </label>
          <input
            type="email"
            name="email"
            value={usuario ? usuario.email : formData.email}
            onChange={handleChange}
            onBlur={() => setTocado(t => ({ ...t, email: true }))}
            className={errors.email ? 'input-error' : ''}
            disabled={!!usuario}
            readOnly={!!usuario}
          />
        </div>
      </div>

      {!submited && (
        <button type="submit" className="boton-reserva">
          Continuar
        </button>
      )}
    </form>
  );
}

export default UserData;