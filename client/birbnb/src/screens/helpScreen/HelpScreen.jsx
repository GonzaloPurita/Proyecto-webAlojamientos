import React, { useState } from "react";
import Swal from "sweetalert2";
import "./HelpScreen.css";

export default function HelpScreen() {
  const [form, setForm] = useState({
    nombre: "",
    email: "",
    asunto: "",
    mensaje: "",
  });

  const [errors, setErrors] = useState({});

  const validate = () => {
    const newErrors = {};
    if (!form.nombre.trim()) newErrors.nombre = "El nombre es obligatorio.";
    if (!form.email.trim()) {
      newErrors.email = "El email es obligatorio.";
    } else if (!/\S+@\S+\.\S+/.test(form.email)) {
      newErrors.email = "Formato de email inválido.";
    }
    if (!form.asunto.trim()) newErrors.asunto = "El asunto es obligatorio.";
    if (!form.mensaje.trim()) newErrors.mensaje = "El mensaje no puede estar vacío.";
    return newErrors;
  };

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setErrors({ ...errors, [e.target.name]: "" });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const newErrors = validate();
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }
  try {
    Swal.fire({
      icon: 'success',
      title: '¡Mensaje enviado!',
      text: 'Gracias por contactarte',
      confirmButtonColor: '#003580',
    });
    setForm({ nombre: "", email: "", asunto: "", mensaje: "" });
  } catch (err) {
    Swal.fire({
      icon: 'error',
      title: '¡No se pudo enviar el mensaje!',
      text: 'Por favor, inténtalo nuevamente',
      confirmButtonColor: '#003580',
    });
  }
  };

  return (
    <div className="help-screen">
      <div className="form-container">
        <h2>¿Necesitás ayuda?</h2>
        <p>Completá el siguiente formulario y te responderemos a la brevedad.</p>
        <form onSubmit={handleSubmit} noValidate>
          <div className="form-group">
            <label>Nombre</label>
            <input
              type="text"
              name="nombre"
              value={form.nombre}
              onChange={handleChange}
              className={errors.nombre ? "error" : ""}
            />
            {errors.nombre && <span className="error-text">{errors.nombre}</span>}
          </div>

          <div className="form-group">
            <label>Email</label>
            <input
              type="email"
              name="email"
              value={form.email}
              onChange={handleChange}
              className={errors.email ? "error" : ""}
            />
            {errors.email && <span className="error-text">{errors.email}</span>}
          </div>

          <div className="form-group">
            <label>Asunto</label>
            <input
              type="text"
              name="asunto"
              value={form.asunto}
              onChange={handleChange}
              className={errors.asunto ? "error" : ""}
            />
            {errors.asunto && <span className="error-text">{errors.asunto}</span>}
          </div>

          <div className="form-group">
            <label>Mensaje</label>
            <textarea
              name="mensaje"
              value={form.mensaje}
              onChange={handleChange}
              className={errors.mensaje ? "error" : ""}
              rows="5"
            />
            {errors.mensaje && <span className="error-text">{errors.mensaje}</span>}
          </div>

          <button type="submit">Enviar</button>
        </form>
      </div>
    </div>
  );
}
