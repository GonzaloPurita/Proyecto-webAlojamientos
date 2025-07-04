import { useState } from "react";
import "./AuthView.css";
import { useNavigate, Link, useLocation } from "react-router-dom";

function AuthView() {
  const [user, setUser] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState(null);
  const [successMessage, setSuccessMessage] = useState(null);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  const from = location.state?.from?.pathname || "/";

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setSuccessMessage(null);

    const data = { user, password };

    try {
      const response = await fetch("http://localhost:3000/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      if (!response.ok) {
        const errorData = await response.json();
        setError(errorData.error || "Error en la autenticación");
        setLoading(false);
        return;
      }

      const result = await response.json();
      setSuccessMessage("Sesión iniciada correctamente");
      localStorage.setItem("token", result.token);
      navigate(from, { replace: true });

    } catch (err) {
      setError("Error de red o servidor");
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
              onChange={(e) => setUser(e.target.value)}
              type="text"
              placeholder="Ej: ejemplo@frba.utn.edu.ar"
              value={user}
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

          {/* Sección de registro */}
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

