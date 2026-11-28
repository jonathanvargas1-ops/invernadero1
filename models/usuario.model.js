const mongoose = require('mongoose');

const usuarioSchema = new mongoose.Schema({
  correo: {
    type: String,
    required: [true, 'El correo es obligatorio'],
    unique: true,
    trim: true,
    lowercase: true,
    maxlength: [100, 'El correo no puede superar los 100 caracteres'],
  },
  hash: {
    type: String,
    required: [true, 'El hash de contraseña es obligatorio'],
  },
  nombre: {
    type: String,
    required: [true, 'El nombre es obligatorio'],
    trim: true,
    maxlength: [60, 'El nombre no puede superar los 60 caracteres'],
  },
  rol: {
    type: String,
    enum: {
      values: ['admin', 'usuario'],
      message: 'El rol no es válido',
    },
    default: 'usuario',
  },
});

module.exports = mongoose.model('Usuario', usuarioSchema);