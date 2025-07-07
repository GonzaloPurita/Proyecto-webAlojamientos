import { useState, useContext } from "react";
import { AuthContext } from "../../context/authContext/AuthContext";
import "./AuthView.css";
import { useNavigate, Link, useLocation } from "react-router-dom";
import { login } from "../../services/userServices";
import { Modal, Spin } from "antd";
import Swal from "sweetalert2";

function AuthView() {
  const [userInput, setUserInput] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState(null);
  const [successMessage, setSuccessMessage] = useState(null);
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();
  const { login: loginContext } = useContext(AuthContext);
  const location = useLocation();
  const from = location.state?.from?.pathname || "/";

    const handleLogin = async (e) => {
    e.preventDefault();
    setError(null);
    setSuccessMessage(null);

    if (!userInput || !password) {
      setError("Ambos campos son obligatorios");
      return;
    }

    setLoading(true);
    try {
      await loginContext(userInput, password); 
      Swal.fire({
        icon: 'success',
        title: '¡Bienvenido!',
        text: 'Sesión iniciada correctamente',
        confirmButtonColor: '#003580',
      });
      navigate(from, { replace: true });
    } catch (err) {
      Swal.fire({
        icon: 'error',
        title: 'Error',
        text: 'Error al iniciar sesión',
        confirmButtonColor: '#d33',
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="general-container">
      <Modal
        open={loading}
        footer={null}
        closable={false}
        centered
        bodyStyle={{
          backgroundColor: "#fff",     
          textAlign: "center",
          padding: "40px"
        }}
        maskStyle={{
          backgroundColor: "rgba(0, 0, 0, 0.2)" 
        }}
      >
        <Spin size="large" />
        <p style={{ marginTop: "20px", fontSize: "16px", color: "#333" }}>
          Iniciando sesión...
        </p>
      </Modal>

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
            <label>Email</label>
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
              Iniciar sesión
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
