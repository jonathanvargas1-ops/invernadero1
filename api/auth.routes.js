const express = require('express');

const crearRouterAuth = (servicio) => {
  const router = express.Router();

  router.post('/registro', async (req, res) => {
    const usuario = await servicio.registrar(req.body);
    res.location(`/api/usuarios/${usuario.id}`).status(201).json(usuario);
  });

  // aquí va POST /login (Fernando)

  return router;
};

module.exports = crearRouterAuth;