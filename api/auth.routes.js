const express = require('express');

const crearRouterAuth = (servicio) => {
  const router = express.Router();

  router.post('/registro', async (req, res) => {
    const usuario = await servicio.registrar(req.body);
    res.location(`/api/usuarios/${usuario.id}`).status(201).json(usuario);
  });

  router.post('/login', async (req, res) => {
    res.json(await servicio.login(req.body));
  });

  return router;
};

module.exports = crearRouterAuth;