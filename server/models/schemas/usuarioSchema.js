import { TipoDeUsuario } from "../entities/enums/tipoDeUsuario.js";
import { Usuario } from "../entities/usuario.js";
import mongoose from "mongoose";
import bcrypt from "bcrypt";

const REGEX_EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const usuarioSchema = new mongoose.Schema({
  nombre: {
    type: String,
    required: true,
    trim: true,
    minlength: 2,
  },
  email: {
    type: String,
    trim: true,
    required: true,
    unique: true,
    match: [REGEX_EMAIL, "¡Email inválido!"],
  },
  tipo: {
    type: String,
    enum: Object.values(TipoDeUsuario),
    required: true,
  },
  password: {
    type: String,
    required: true,
    minlength: 6,
    select: false, // por seguridad: no se expone por defecto en consultas
  },
},
{
  timestamps: true,
  collection: "usuarios",
});

// Middleware para hashear el password antes de guardar
usuarioSchema.pre("save", async function (next) {
  if (!this.isModified("password")) return next();

  try {
    const salt = await bcrypt.genSalt(10);
    this.password = await bcrypt.hash(this.password, salt);
    next();
  } catch (error) {
    next(error);
  }
});

// Cargar clase de dominio
usuarioSchema.loadClass(Usuario);

// Exportar modelo
export const usuarioModel = mongoose.model("Usuario", usuarioSchema);