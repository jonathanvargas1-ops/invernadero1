const { ErrorApi } = require('../errores');
const { exigirObjeto, textoObligatorio, textoOpcional } = require('../utils/validaciones');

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
}