const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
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

  async login({ correo, clave } = {}) {
    if (typeof correo !== 'string' || typeof clave !== 'string' || !correo.trim() || !clave) {
      throw new ErrorApi(400, 'El correo y la clave son obligatorios');
    }

    const conHash = await this.repo.buscarConHash(normalizar(correo));
    const coincide = conHash ? await bcrypt.compare(clave, conHash.hash) : false;
    if (!coincide) {
      throw new ErrorApi(401, 'Credenciales inválidas');
    }

    const usuario = await this.repo.buscarPorId(conHash.id);
    const token = jwt.sign({ id: usuario.id, rol: usuario.rol }, this.secreto, {
      expiresIn: this.expira,
    });
    return { token, usuario };
  }
}

module.exports = { AuthService };