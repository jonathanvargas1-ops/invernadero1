const mongoose = require('mongoose');

const invernaderoSchema = new mongoose.Schema({
  nombre: {
    type: String, 
    required: [true, 'El nombre del invernadero es obligatorio'],
    trim: true,
    minlength: [2, 'El nombre debe tener al menos 2 caracteres'], 
    maxlength: [100, 'El nombre no puede superar 100 caracteres']
  },
  zona: {
    type: String, 
    required: [true, 'La zona es obligatoria'],
    trim: true, 
    minlength: [2, 'La zona debe tener al menos 2 caracteres'],
    maxlength: [100, 'La zona no puede superar 100 caracteres']
  },
  direccion: {
    type: String, 
    required: [true, 'La dirección es obligatoria'],
    trim: true, 
    minlength: [2, 'La dirección debe tener al menos 2 caracteres'],
    maxlength: [100, 'La dirección no puede superar 100 caracteres']
  },
  estado: { 
    type: String, 
    trim: true, 
    default: 'Operativo', 
    maxlength: [100, 'El estado no puede superar 100 caracteres'] },
    usuarioId: { type: mongoose.Schema.Types.ObjectId, ref: 'Usuario', required: true, index: true }
}, { timestamps: true });

invernaderoSchema.index({ usuarioId: 1, nombre: 1 }, { unique: true, collation: { locale: 'es', strength: 2 } });

module.exports = mongoose.model('Invernadero', invernaderoSchema);