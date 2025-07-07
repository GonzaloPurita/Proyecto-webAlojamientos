import "./RegisterView.css";
import { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { register } from "../../services/userServices";
import Swal from "sweetalert2";
import { Spin } from "antd";
import LoadingWrapper from "../loadingWrapper/LoadingWrapper.jsx"

function RegisterView() {
  const [nombre, setNombre] = useState("");
  const [email, setEmail] = useState("");
  const [tipo, setTipo] = useState("huesped");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  // Para navegacion
  const location = useLocation();
  const navigate = useNavigate();

  const from = location.state?.from?.pathname || "/";

  const isValidEmail = (email) =>
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());

  const handleRegister = async (e) => {
    e.preventDefault();

    // Validaciones básicas
    if (!nombre.trim()) {
      Swal.fire("Campo obligatorio", "El nombre es obligatorio", "warning");
      return;
    }
    if (!isValidEmail(email)) {
      Swal.fire("Email inválido", "Ingresá un email válido", "warning");
      return;
    }
    if (!password || password.length < 6) {
      Swal.fire(
        "Contraseña débil",
        "La contraseña debe tener al menos 6 caracteres",
        "warning"
      );
      return;
    }

    setLoading(true);

    try {
      await register({ nombre, email, tipo, password });
      Swal.fire({
        title: "Registro exitoso",
        text: "Tu cuenta fue creada correctamente.",
        icon: "success",
        confirmButtonText: "Iniciar sesión",
        confirmButtonColor: "#003580"
      }).then(() => {
        navigate("/auth/login");
      });
    } catch (err) {
      Swal.fire("Error", "usuario no encontrado" || "Error al registrar", "error");
    } finally {
      setLoading(false);
    }
    navigate(from, { replace: true });
  };

  return (
    <div className="general-container">
      {loading ? (
         <LoadingWrapper mensaje="Registrando..." />
      ) : (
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
              />

              <label>Email</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="ejemplo@correo.com"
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
              />

              <button className="login-button" type="submit" disabled={loading}>
                Registrarse
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

export default RegisterView;




