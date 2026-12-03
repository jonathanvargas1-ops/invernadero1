const Usuario = require('../models/usuario.model');

const aUsuario = (doc) =>
  doc && {
    id: doc.id,
    correo: doc.correo,
    nombre: doc.nombre,
    rol: doc.rol,
  };

class UsuarioRepositoryMongo {
  async agregar(datos) {
    const doc = await Usuario.create(datos);
    return aUsuario(doc);
  }

  async buscarConHash(correo) {
    const doc = await Usuario.findOne({ correo });
    if (!doc) return null;
    return {
      id: doc.id,
      correo: doc.correo,
      hash: doc.hash,
    };
  }

  async buscarPorCorreo(correo) {
    const doc = await Usuario.findOne({ correo });
    return aUsuario(doc);
  }

  async listar() {
    const docs = await Usuario.find();
    return docs.map(aUsuario);
  }

  async buscarPorId(id) {
    const doc = await Usuario.findById(id);
    return aUsuario(doc);
  }

  async actualizar(id, datos) {
    const doc = await Usuario.findByIdAndUpdate(id, datos, {
      returnDocument: 'after',
      runValidators: true,
    });
    return aUsuario(doc);
  }

  async eliminar(id) {
    const eliminado = await Usuario.findByIdAndDelete(id);
    return Boolean(eliminado);
  }
}

module.exports = { UsuarioRepositoryMongo };