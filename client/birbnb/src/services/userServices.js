import axios from 'axios'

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
    const ruta = "http://localhost:3000/usuarios"
    try {
        const response = await axios.get(ruta)
        return response.data.datos
    } catch (error) {
        console.error('Error al obtener los usuarios', error)
        return []
    }
}

export const getByEmail = async (email) => {
    const ruta = "http://localhost:3000/usuarios/byEmail/" + email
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
      const response = await fetch("http://localhost:3000/usuarios", {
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