const express = require('express');

function crearRouterCultivos(cultivoService) {
  const router = express.Router();

  router.get('/', async (req, res) => {
    res.json(await cultivoService.listar(req.usuario.id));
  });

  router.get('/:id', async (req, res) => {
    res.json(await cultivoService.obtener(req.params.id, req.usuario.id));
  });

  router.post('/', async (req, res) => {
    const creado = await cultivoService.crear(req.body, req.usuario.id);
    res.status(201).location(`/api/cultivos/${creado.id}`).json(creado);
  });

  router.put('/:id', async (req, res) => {
    res.json(await cultivoService.reemplazar(req.params.id, req.body, req.usuario.id));
  });

  router.patch('/:id', async (req, res) => {
    res.json(await cultivoService.modificar(req.params.id, req.body, req.usuario.id));
  });

  router.delete('/:id', async (req, res) => {
    await cultivoService.eliminar(req.params.id, req.usuario.id);
    res.status(204).end();
  });

  return router;
}

module.exports = crearRouterCultivos;