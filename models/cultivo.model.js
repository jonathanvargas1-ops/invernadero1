const mongoose = require('mongoose');

const cultivoSchema = new mongoose.Schema({
    nombre: {
    type: String, required: [true, 'El nombre del cultivo es obligatorio'],
    trim: true, minlength: [2, 'El nombre debe tener al menos 2 caracteres'], maxlength: [60, 'El nombre no puede superar 60 caracteres']
  },
  tipo: {
    type: String, required: [true, 'El tipo del cultivo es obligatorio'],
    trim: true, minlength: [2, 'El tipo debe tener al menos 2 caracteres'], maxlength: [60, 'El tipo no puede superar 60 caracteres']
  },
  estado: {
    type: String, required: [true, 'El estado del cultivo es obligatorio'],
    trim: true, minlength: [2, 'El estado debe tener al menos 2 caracteres'], maxlength: [60, 'El estado no puede superar 60 caracteres']
  },
  usuarioId: { type: mongoose.Schema.Types.ObjectId, ref: 'Usuario', required: true, index: true }
}, { timestamps: true });
cultivoSchema.index({ usuarioId: 1, nombre: 1 }, { unique: true, collation: { locale: 'es', strength: 2 } });

module.exports = mongoose.model('Cultivo', cultivoSchema);