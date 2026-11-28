const { ErrorApi } = require('../errores');

const COSTO = 10;

const normalizar = (correo) => correo.trim().toLowerCase();

function validarCorreo(correo) {
  if (typeof correo !== 'string' || !/^\S+@\S+\.\S+$/.test(correo.trim())) {
    throw new ErrorApi(400, 'El correo no es válido');
  }
}

function validarClave(clave) {
  if (typeof clave !== 'string' || clave.length < 8) {
    throw new ErrorApi(400, 'La clave debe tener al menos 8 caracteres');
  }
}

function validarNombre(nombre) {
  if (typeof nombre !== 'string' || !nombre.trim()) {
    throw new ErrorApi(400, 'El nombre es obligatorio');
  }
}

module.exports = {
  COSTO,
  normalizar,
  validarCorreo,
  validarClave,
  validarNombre,
};