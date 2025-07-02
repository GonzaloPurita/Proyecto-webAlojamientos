import axios from 'axios'

export const userExists = async (usuario) => {
    const usuarioBuscado = getAllUsers.filter(u => u.nombre === usuario.nombre && u.email === usuario.email)
    if(usuarioBuscado > 0)
    return usuarioBuscado[0]
    else return null
}

export const getAllUsers = async () => {
    const ruta = `localhost:3000/usuarios`
    try {
        const response = await axios.get(ruta)
        return response.data.datos
    } catch (error) {
        console.error('Error al obtener los usuarios', error)
        return []
    }
}

/*
usuario = {
    "nombre": "Valentin",
    "email": "valen@gmail.com",
    "tipo": "huesped"
}
*/
export const postUsers = async (usuario) => {
    const ruta = `http://localhost:3000/usuarios`
    try {
        const response = await axios.post(ruta, usuario)
        return response.data
    } catch (error) {
        console.error('Error al crear el usuario', error)
        return null
    }
}