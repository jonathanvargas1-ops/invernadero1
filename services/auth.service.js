const bcrypt = require('bcryptjs');
const {
  COSTO,
  normalizar,
  validarCorreo,
  validarClave,
  validarNombre,
} = require('./usuarios.reglas');
const { ErrorApi } = require('../errores');

class AuthService {
  constructor(repo, { secreto, expira } = {}) {
    this.repo = repo;
    this.secreto = secreto;
    this.expira = expira;
  }

  async registrar({ correo, clave, nombre } = {}) {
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
    });
  }
}

module.exports = { AuthService };