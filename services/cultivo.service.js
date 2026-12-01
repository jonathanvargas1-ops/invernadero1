const { ErrorApi } = require('../errores');
const { exigirObjeto, textoObligatorio, textoOpcional } = require('../utils/validaciones');


class CultivoService {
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
    for (const campo of ['nombre', 'tipo', 'estado']) {
      const valor = textoOpcional(b[campo], campo);
      if (valor !== undefined) datos[campo] = valor;
    }
    if (Object.keys(datos).length === 0) {
      throw new ErrorApi(400, 'Envía al menos un campo a modificar: nombre, tipo o estado');
    }
    await this._propio(id, usuarioId);
    if (datos.nombre) await this._exigirNombreLibre(usuarioId, datos.nombre, id);
    return this.repo.actualizar(id, datos);
  }

  async eliminar(id, usuarioId) {
    await this._propio(id, usuarioId);
    await this.repo.eliminar(id);
  }

}
  