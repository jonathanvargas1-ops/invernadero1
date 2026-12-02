const { ErrorApi } = require('../errores');
const { exigirObjeto, textoObligatorio, textoOpcional } = require('../utils/validaciones');
const LIMITE = { max: 100 };
class InvernaderoService {
  constructor(repo) {
    this.repo = repo;
  }

  async listar(usuarioId) {
    return this.repo.listarPorUsuario(usuarioId);
  }

  async obtener(id, usuarioId) {
    return this._propio(id, usuarioId);
  }

  async crear(body, usuarioId) {
    const datos = this._validarCompleto(body);
    await this._exigirNombreLibre(usuarioId, datos.nombre);
    return this.repo.agregar({ ...datos, usuarioId });
  }

  async reemplazar(id, body, usuarioId) {
    const datos = this._validarCompleto(body);
    await this._propio(id, usuarioId);
    await this._exigirNombreLibre(usuarioId, datos.nombre, id);
    return this.repo.actualizar(id, datos);
  }
  async modificar(id, body, usuarioId) {
    const b = exigirObjeto(body);
    const datos = {};
    for (const campo of ['nombre', 'zona', 'direccion', 'estado']) {
      const valor = textoOpcional(b[campo], campo, LIMITE);
      if (valor !== undefined) datos[campo] = valor;
    }
    if (Object.keys(datos).length === 0) {
      throw new ErrorApi(400, 'Envía al menos un campo a modificar: nombre, zona, direccion o estado');
    }
    await this._propio(id, usuarioId);
    if (datos.nombre) await this._exigirNombreLibre(usuarioId, datos.nombre, id);
    return this.repo.actualizar(id, datos);
  }

  async eliminar(id, usuarioId) {
    await this._propio(id, usuarioId);
    await this.repo.eliminar(id);
  }

  _validarCompleto(body) {
    const b = exigirObjeto(body);
    return {
      nombre: textoObligatorio(b.nombre, 'nombre', LIMITE),
      zona: textoObligatorio(b.zona, 'zona', LIMITE),
      direccion: textoObligatorio(b.direccion, 'direccion', LIMITE),
      estado: b.estado === undefined ? 'Operativo' : textoObligatorio(b.estado, 'estado', LIMITE)
    };
  }

  async _propio(id, usuarioId) {
    const invernadero = await this.repo.buscarPorId(id); // id mal formado -> CastError -> 400
    if (!invernadero) throw new ErrorApi(404, 'Invernadero no encontrado');
    if (invernadero.usuarioId !== String(usuarioId)) throw new ErrorApi(403, 'No tienes permiso sobre este invernadero');
    return invernadero;
  }

  async _exigirNombreLibre(usuarioId, nombre, excluirId) {
    const repetido = await this.repo.buscarPorNombre(usuarioId, nombre);
    if (repetido && repetido.id !== String(excluirId)) {
      throw new ErrorApi(409, `Ya tienes un invernadero llamado "${nombre}"`);
    }
  }
}

module.exports = InvernaderoService;
