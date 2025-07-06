import './UserData.css';
import { useContext, useState } from 'react';
import { BookingScreenContext } from '../../screens/bookingScreen/BookingScreen';
import { emailExists } from '../../services/userServices';

function UserData() {
  const [formData, setFormData] = useState({
    nombre: '',
    email: '',
    password: ''
  });

  const [errors, setErrors] = useState({});
  const [tocado, setTocado] = useState({ nombre: false, email: false, password: false });
  const [submited, setSubmited] = useState(false);
  const { handleFormSubmit, usuario } = useContext(BookingScreenContext);

  let nombreInvalido = tocado.nombre && formData.nombre.trim() === '';
  let emailInvalido = tocado.email && formData.email.trim() === '';
  let passwordInvalida = tocado.password && formData.password.trim() === '';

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
    if (!formData.password.trim()) {
      newErrors.password = 'required';
      setTocado(t => ({ ...t, password: true }));
    }
    if (!formData.email.trim()) {
      newErrors.email = 'required';
      setTocado(t => ({ ...t, email: true }));
    } else if (!emailRegex.test(formData.email)) {
      newErrors.email = 'invalid';
    } else if (emailExists(formData.email)) {
      newErrors.emailExists = 'exists';
    }

    setErrors(newErrors);

    if (Object.keys(newErrors).length === 0) {
      handleFormSubmit(formData);
      setSubmited(true);
    }
  };

  return (
    <form className="usuario-data" onSubmit={handleSubmit} noValidate>
      <h3 className="introduceDatos-title">Introduce tus datos</h3>

      <div className="intro-ingresoDato">
        {!usuario && (
          <div className="circulo">✔</div>
        )}
        {!usuario && (
          <p>
            ¡Ya casi estás! Solo tienes que rellenar los campos!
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
        <div className="data-nombreYapellido">
          <div className="data-nombre">
            <label>
              Contraseña {(errors.password && <span style={{ color: 'red' }}>*</span>) || (passwordInvalida && <span style={{ color: 'red' }}>*</span>)}
            </label>
            <input
              type="text"
              name="password"
              value={usuario ? usuario.password : formData.password}
              onChange={handleChange}
              onBlur={() => setTocado(t => ({ ...t, password: true }))}
              className={errors.password ? 'input-error' : ''}
              disabled={!!usuario}
              readOnly={!!usuario}
            />
            {passwordInvalida && (
              <span style={{ color: 'red', fontSize: '13px' }}>Ingrese su contraseña</span>
            )}
          </div>
        </div>

        <div className="data-email">
          <label>
            Email{' '}
            {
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
          {emailInvalido && (
            <span style={{ color: 'red', fontSize: '13px' }}>Ingrese su email</span>
          )}
          {errors.email && !emailInvalido && (
            <span style={{ color: 'red', fontSize: '13px' }}>Ingrese un email válido</span>
          )}
          {errors.emailExists && (
            <span style={{ color: 'red', fontSize: '13px' }}>Este mail ya se encuentra registrado</span>
          )}
        </div>
      </div>

      {!submited && (
        <div className='boton-reserva-container'>
          <button type="submit" className="boton-reserva">
            Continuar
          </button>
        </div>
      )}
    </form>
  );
}

export default UserData;