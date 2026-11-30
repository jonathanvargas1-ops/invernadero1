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