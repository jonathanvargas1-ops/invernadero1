const { ErrorApi } = require('../errores');

function exigirObjeto(body) {
  if (!body || typeof body !== 'object' || Array.isArray(body)) {
    throw new ErrorApi(400, 'El cuerpo de la petición debe ser un objeto JSON');
  }
  return body;
}

function textoObligatorio(valor, campo, { min = 2, max = 60 } = {}) {
  if (typeof valor !== 'string' || valor.trim() === '') {
    throw new ErrorApi(400, `El campo ${campo} es obligatorio y debe ser texto`);
  }
  const limpio = valor.trim();
  if (limpio.length < min || limpio.length > max) {
    throw new ErrorApi(400, `El campo ${campo} debe tener entre ${min} y ${max} caracteres`);
  }
  return limpio;
}

function textoOpcional(valor, campo, opciones) {
  if (valor === undefined) return undefined;
  return textoObligatorio(valor, campo, opciones);
}

module.exports = { exigirObjeto, textoObligatorio, textoOpcional };