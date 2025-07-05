import { useState,useContext } from "react";
import { AuthContext } from "../../context/authContext/AuthContext";
import "./AuthView.css";
import { useNavigate, Link, useLocation } from "react-router-dom";
import { login } from "../../services/userService";
import Swal from 'sweetalert2';

function AuthView() {
  const [userInput, setUserInput] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState(null);
  const [successMessage, setSuccessMessage] = useState(null);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const { login, user } = useContext(AuthContext);
  const location = useLocation();
  const from = location.state?.from?.pathname || "/";

const handleLogin = async (e) => {
  e.preventDefault();
  setLoading(true);
  setError(null);
  setSuccessMessage(null);

    try {
      await login(userInput, password); 
      Swal.fire({
      icon: 'success',
      title: '¡Bienvenido!',
      text: 'Sesión iniciada correctamente',
      confirmButtonColor: '#3085d6',
      });
      navigate(from, { replace: true });

    } catch (err) {
      Swal.fire({
      icon: 'error',
      title: 'Error',
      text: err.message || 'Error al iniciar sesión',
      confirmButtonColor: '#d33',
    });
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
          <h2>Acceder a tu cuenta</h2>
        </div>
        <div className="login-inputs">
          <form onSubmit={handleLogin}>
            <label>Usuario o email</label>
            <input
              onChange={(e) => setUserInput(e.target.value)}
              type="text"
              placeholder="Ej: ejemplo@frba.utn.edu.ar"
              value={userInput}
            />
            <label>Contraseña</label>
            <input
              onChange={(e) => setPassword(e.target.value)}
              type="password"
              placeholder="••••••••"
              value={password}
            />
            <button className="login-button" type="submit" disabled={loading}>
              {loading ? "Ingresando..." : "Iniciar sesión"}
            </button>
            {error && <p style={{ color: "red" }}>{error}</p>}
            {successMessage && <p style={{ color: "green" }}>{successMessage}</p>}
          </form>

           <div style={{ marginTop: "1.5rem" }}>
            <p style={{ marginBottom: "0.5rem", color: "#333" }}>
              ¿No estás registrado?
            </p>
            <Link to="/auth/register">
              <button className="login-button">Registrarse</button>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

export default AuthView;