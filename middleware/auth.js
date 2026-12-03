const jwt = require('jsonwebtoken');
const { ErrorApi } = require('../errores');

function verificarToken(req, res, next) {
  const [tipo, token] = (req.headers.authorization || '').split(' ');
  if (tipo !== 'Bearer' || !token) return next(new ErrorApi(401, 'Token requerido'));
  try {
    const payload = jwt.verify(token, process.env.JWT_SECRET);
    req.usuario = { id: payload.id, rol: payload.rol };
    next();
  } catch (err) {
    next(new ErrorApi(401, err.name === 'TokenExpiredError' ? 'Token vencido' : 'Token inválido'));
  }
}

module.exports = verificarToken;