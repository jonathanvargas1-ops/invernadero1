const bcrypt = require('bcryptjs');
const {
  COSTO,
  normalizar,
  validarCorreo,
  validarClave,
  validarNombre,
} = require('./usuarios.reglas');
const { ErrorApi } = require('../errores');

class UsuariosService {
  constructor(repo) {
    this.repo = repo;
  }

  async listar() {
    return this.repo.listar();
  }

  async buscar(id) {
    const usuario = await this.repo.buscarPorId(id);
    if (!usuario) {
      throw new ErrorApi(404, 'No existe el usuario');
    }
    return usuario;
  }

  async crear({ correo, clave, nombre, rol } = {}) {
    validarCorreo(correo);
    validarClave(clave);
    validarNombre(nombre);

    const correoNormalizado = normalizar(correo);
    const existente = await this.repo.buscarPorCorreo(correoNormalizado);
    if (existente) {
      throw new ErrorApi(409, 'Ya existe un usuario registrado con ese correo');
    }

    const hash = await bcrypt.hash(clave, COSTO);
    return this.repo.agregar({
      correo: correoNormalizado,
      nombre: nombre.trim(),
      hash,
      rol,
    });
  }

  async editar(id, datos = {}) {
    await this.buscar(id);

    const cambios = {};

    if (datos.correo !== undefined) {
      validarCorreo(datos.correo);
      const correoNormalizado = normalizar(datos.correo);
      const existente = await this.repo.buscarPorCorreo(correoNormalizado);
      if (existente && existente.id !== id) {
        throw new ErrorApi(409, 'Ya existe un usuario registrado con ese correo');
      }
      cambios.correo = correoNormalizado;
    }

    if (datos.clave !== undefined) {
      validarClave(datos.clave);
      cambios.hash = await bcrypt.hash(datos.clave, COSTO);
    }

    if (datos.nombre !== undefined) {
      validarNombre(datos.nombre);
      cambios.nombre = datos.nombre.trim();
    }

    if (datos.rol !== undefined) {
      cambios.rol = datos.rol;
    }
    if (Object.keys(cambios).length === 0) {
  throw new ErrorApi(400, 'No se proporcionaron cambios válidos');
}
    return this.repo.actualizar(id, cambios);
  }
  async reemplazar(id, { correo, clave, nombre, rol } = {}) {
    await this.buscar(id);

    validarCorreo(correo);
    validarClave(clave);
    validarNombre(nombre);

    const correoNormalizado = normalizar(correo);
    const existente = await this.repo.buscarPorCorreo(correoNormalizado);
    if (existente && existente.id !== id) {
      throw new ErrorApi(409, 'Ya existe un usuario registrado con ese correo');
    }

    const hash = await bcrypt.hash(clave, COSTO);
    const datosCompletos = {
      correo: correoNormalizado,
      nombre: nombre.trim(),
      hash,
      rol: rol ?? 'usuario',
    };

    return this.repo.actualizar(id, datosCompletos);
  }

  async eliminar(id) {
    const eliminado = await this.repo.eliminar(id);
    if (!eliminado) {
      throw new ErrorApi(404, 'No existe el usuario');
    }
  }
}

module.exports = { UsuariosService };