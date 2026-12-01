const express = require('express');

const crearRouterUsuarios = (servicio) => {
  const router = express.Router();

  router.get('/', async (req, res) => {
    res.json(await servicio.listar());
  });
  router.get('/:id', async (req, res) => {
    res.json(await servicio.buscar(req.params.id));
  });

  router.post('/', async (req, res) => {
    const usuario = await servicio.crear(req.body);
    res.location(`/api/usuarios/${usuario.id}`).status(201).json(usuario);
  });

  router.put('/:id', async (req, res) => {
    res.json(await servicio.editar(req.params.id, req.body));
  });