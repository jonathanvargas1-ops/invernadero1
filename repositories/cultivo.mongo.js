const Cultivo = require('../models/cultivo.model');

const aCultivo = (doc) =>
  doc && {
    id: doc.id,
    nombre: doc.nombre,
    tipo: doc.tipo,
    estado: doc.estado,
    usuarioId: doc.usuarioId.toString(),
  };

class CultivoRepositoryMongo {
  async agregar(datos) {
    const doc = await Cultivo.create(datos);
    return aCultivo(doc);
  }

  async listarPorUsuario(usuarioId) {
    const docs = await Cultivo.find({ usuarioId }).sort({ createdAt: 1 });
    return docs.map(aCultivo);
  }

  async buscarPorId(id) {
    const doc = await Cultivo.findById(id);
    return aCultivo(doc);
  }

  async buscarPorNombre(usuarioId, nombre) {
    const doc = await Cultivo.findOne({ usuarioId, nombre }).collation({ locale: 'es', strength: 2 });
    return aCultivo(doc);
  }

  async actualizar(id, datos) {
    const doc = await Cultivo.findByIdAndUpdate(id, datos, {
      returnDocument: 'after',
      runValidators: true,
    });
    return aCultivo(doc);
  }

  async eliminar(id) {
    const eliminado = await Cultivo.findByIdAndDelete(id);
    return Boolean(eliminado);
  }
}

module.exports = CultivoRepositoryMongo;