

import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./RegisterView.css";
import { register } from "../../services/userService";

function RegisterView() {
  const [nombre, setNombre] = useState("");
  const [email, setEmail] = useState("");
  const [tipo, setTipo] = useState("huesped");
  const [password, setPassword] = useState("");
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  const handleRegister = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      await register({ nombre, email, tipo, password });
      alert("Usuario creado correctamente");
      navigate("/auth/login");
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="general-container">
      <div className="login-card">
        <img
          src="/LOGO.png"
          alt="UTN Logo"
          style={{ width: "80px", marginBottom: "10px" }}
        />
        <div className="login-header">
          <h2>Crear una cuenta</h2>
        </div>
        <div className="login-inputs">
          <form onSubmit={handleRegister}>
            <label>Nombre completo</label>
            <input
              type="text"
              value={nombre}
              onChange={(e) => setNombre(e.target.value)}
              placeholder="Ej: Juan Pérez"
              required
            />

            <label>Email</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="ejemplo@correo.com"
              required
            />

            <label>Tipo de usuario</label>
            <select value={tipo} onChange={(e) => setTipo(e.target.value)}>
              <option value="huesped">Huésped</option>
              <option value="anfitrion">Anfitrión</option>
            </select>

            <label>Contraseña</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              required
            />

            <button className="login-button" type="submit" disabled={loading}>
              {loading ? "Registrando..." : "Registrarse"}
            </button>

            {error && <p style={{ color: "red" }}>{error}</p>}
          </form>
        </div>
      </div>
    </div>
  );
}

export default RegisterView;



