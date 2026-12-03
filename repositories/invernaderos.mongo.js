const Invernadero = require('../models/invernadero.model');

const aInvernadero = (doc) =>
  doc && {
    id: doc.id,
    nombre: doc.nombre,
    zona: doc.zona,
    direccion: doc.direccion,
    estado: doc.estado,
    usuarioId: doc.usuarioId.toString(),
  };

class InvernaderoRepositoryMongo {

  async agregar(datos) {
    const doc = await Invernadero.create(datos);
    return aInvernadero(doc);
  }

  async listarPorUsuario(usuarioId) {
    const docs = await Invernadero.find({ usuarioId }).sort({ createdAt: 1 });
    return docs.map(aInvernadero);
  }

  async buscarPorId(id) {
    const doc = await Invernadero.findById(id);
    return aInvernadero(doc);
  }

  async buscarPorNombre(usuarioId, nombre) {
    const doc = await Invernadero.findOne({ usuarioId, nombre }).collation({ locale: 'es', strength: 2 });
    return aInvernadero(doc);
  }

  async actualizar(id, datos) {
    const doc = await Invernadero.findByIdAndUpdate(id, datos, {
      returnDocument: 'after',
      runValidators: true,
    });
    return aInvernadero(doc);
  }

  async eliminar(id) {
    const eliminado = await Invernadero.findByIdAndDelete(id);
    return Boolean(eliminado);
  }
}

module.exports = InvernaderoRepositoryMongo;