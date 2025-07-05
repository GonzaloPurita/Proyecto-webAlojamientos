export async function login(user, password) {
  const data = { user, password };

  const response = await fetch("http://localhost:3000/auth/login", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });

  if (!response.ok) {
    const errorData = await response.json();
    throw new Error(errorData.error || "Error en la autenticación");
  }

  const result = await response.json();
  localStorage.setItem("token", result.token);
  return result;
}

export function logout() {
  localStorage.removeItem("token");
  window.location.href = "/";
}

export async function register({ nombre, email, tipo, password }) {
  const usuarioData = { nombre, email, tipo, password };

  const response = await fetch("http://localhost:3000/usuarios", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(usuarioData),
  });

  if (!response.ok) {
    const errorData = await response.json();
    throw new Error(errorData.error || "Error al registrar usuario");
  }

  return await response.json();
}