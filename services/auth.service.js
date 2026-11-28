const bcrypt = require('bcryptjs');
const { ErrorApi } = require('../errores');

const COSTO = 10;

const normalizar = (correo) => correo.trim().toLowerCase();

function validarRegistro(correo, clave, nombre) {
  if (typeof correo !== 'string' || !/^\S+@\S+\.\S+$/.test(correo.trim())) {
    throw new ErrorApi(400, 'El correo no es válido');
  }
  if (typeof clave !== 'string' || clave.length < 8) {
    throw new ErrorApi(400, 'La clave debe tener al menos 8 caracteres');
  }
  if (typeof nombre !== 'string' || !nombre.trim()) {
    throw new ErrorApi(400, 'El nombre es obligatorio');
  }
}

class AuthService {
  constructor(repo, { secreto, expira } = {}) {
    this.repo = repo;
    this.secreto = secreto;
    this.expira = expira;
  }
  async registrar({ correo, clave, nombre } = {}) {
    validarRegistro(correo, clave, nombre);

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

module.exports = AuthService;