import mongoose from "mongoose"
import bcrypt from "bcryptjs"
import jwt from "jsonwebtoken"
import { Usuario } from "../models/entities/usuario.js"

export class UsuarioService {
    constructor(usuarioRepository) {
        this.usuarioRepository = usuarioRepository
    }

    async findById(id) {
        if (!mongoose.isValidObjectId(id)) {
            throw new Error(`¡El ID: ${id} no es válido!`)
        }
        const usuario = await this.usuarioRepository.findById(id)
        return usuario ? this.toDTO(usuario) : null
    }

    async findByEmail(email) {
        const usuario = await this.usuarioRepository.findByEmail(email)
        return usuario ? this.toDTO(usuario) : null
    }

    async create(usuarioData) {
        const { nombre, email, tipo, password } = usuarioData;

        // Verificar si el email ya está registrado
        const existente = await this.usuarioRepository.findByEmail(email);
        if (existente) {
            throw new Error("Ya existe un usuario con ese email");
        }

        const hashedPassword = await bcrypt.hash(password, 10);
        const usuarioNuevo = new Usuario(nombre, email, tipo);
        usuarioNuevo.password = hashedPassword;

        const usuarioGuardado = await this.usuarioRepository.save(usuarioNuevo);
        return this.toDTO(usuarioGuardado);
    }

    async changeType(tipoDeUsuario) {
        const { nombre, email, tipo, password } = usuarioData;

        const existente = await this.usuarioRepository.findByEmail(email);
        if (existente) {
            throw new Error("Ya existe un usuario con ese email");
        }

        const hashedPassword = await bcrypt.hash(password, 10);
        const usuarioNuevo = new Usuario(nombre, email, tipo);
        usuarioNuevo.password = hashedPassword;

        const usuarioGuardado = await this.usuarioRepository.save(usuarioNuevo);
        return this.toDTO(usuarioGuardado);
    }

    async login(email, passwordPlano) {
        console.log("INGRESO A SERVICE")
        const usuario = await this.usuarioRepository.findByEmail(email)
        console.log("Este es el usuario",usuario)
        if (!usuario) {
            throw new Error("Usuario no encontrado")
        }

        const esValido = await bcrypt.compare(passwordPlano, usuario.password)
        if (!esValido) {
            throw new Error("Contraseña incorrecta")
        }

        const payload = {
            id: usuario.id,
            email: usuario.email,
            nombre: usuario.nombre,
            tipo: usuario.tipo
        }

        const token = jwt.sign(payload, process.env.JWT_SECRET, {
            expiresIn: '1h'
        })

        return {
            token,
            usuario: this.toDTO(usuario)
        }
    }

    
    async updateUserType(email, newType) {

        const validTypes = ['huesped', 'anfitrion'];
        if (!validTypes.includes(newType)) {
            throw new Error(`Tipo de usuario inválido: ${newType}. Debe ser 'huesped' o 'anfitrion'`);
        }

        const existingUser = await this.usuarioRepository.findByEmail(email);
        if (!existingUser) {
            throw new Error(`Usuario con email ${email} no encontrado`);
        }

        const updatedUser = await this.usuarioRepository.updateUserType(existingUser._id, newType);
        
        return this.toDTO(updatedUser);
    }


    toDTO(usuario) {
        return {
            id: usuario.id,
            nombre: usuario.nombre,
            email: usuario.email,
            tipo: usuario.tipo
        }
    }
}


