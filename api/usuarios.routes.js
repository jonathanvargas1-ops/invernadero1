const express = require('express');

const crearRouterUsuarios = (servicio) => {
  const router = express.Router();

  router.get('/', async (req, res) => {
    res.json(await servicio.listar());
  });