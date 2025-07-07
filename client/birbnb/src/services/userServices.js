import axios from 'axios'

const BASIC_URL_USER = 'https://birbnb-ktw2.onrender.com'

export const userExists = async (usuario) => {
    const usuarios = getAllUsers()
    const usuarioBuscado = usuarios.filter(u => u.nombre === usuario.nombre && u.email === usuario.email)
    if(usuarioBuscado > 0)
    return usuarioBuscado[0]
    else return null
}

export const emailExists = async (unEmail) => {
    const users = await getAllUsers();
    const usuarioBuscado = users.filter(u => u.email === unEmail);
    if (usuarioBuscado.length > 0)
        return usuarioBuscado[0];
    else
        return null;
}

export const getAllUsers = async () => {
    const ruta = `${BASIC_URL_USER}/usuarios`
    try {
        const response = await axios.get(ruta)
        return response.data.datos
    } catch (error) {
        console.error('Error al obtener los usuarios', error)
        return []
    }
}

export const getByEmail = async (email) => {
    const ruta = `${BASIC_URL_USER}/usuarios/byEmail/` + email
    try {
        const response = await axios.get(ruta)
        return response.data
    } catch (error) {
        console.error('Error al obtener los usuarios', error)
        return []
    }
}


export const postUsers = async (usuario) => {
    try {
      const response = await fetch(`${BASIC_URL_USER}"/usuarios`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(usuario),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || "Error al registrar usuario");
      }
      alert("Usuario creado correctamente");
    } catch (err) {
      console.log(err.message);
    }
}

export async function login(user, password) {
  const data = { user, password };

  const response = await fetch(`${BASIC_URL_USER}/auth/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });

  if (!response.ok) {
    const errorData = await response.json();
    throw new Error(errorData.error ( "Error en la autenticación"));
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

  const response = await fetch(`${BASIC_URL_USER}/usuarios`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(usuarioData),
  });

  if (!response.ok) {
    const errorData = await response.json();
    throw new Error(errorData.error  ("Error al registrar usuario"));
  }

  return await response.json();
}

export async function changeUserType(email, newType) {
  const token = localStorage.getItem("token");
  
  const response = await fetch(`${BASIC_URL_USER}/usuarios/gestionTipo/${newType}`, {
    method: "PUT",
    headers: { 
      "Content-Type": "application/json",
      "Authorization": `Bearer ${token}`
    },
    body: JSON.stringify({ email }),
  });

  if (!response.ok) {
    const errorData = await response.json();
    throw new Error(errorData.error || "Error al cambiar el tipo de usuario");
  }

  return await response.json();
}