const express = require('express');

function crearRouterInvernaderos(invernaderoService) {
  const router = express.Router();

  router.get('/', async (req, res) => {
    res.json(await invernaderoService.listar(req.usuario.id));
  });

  router.get('/:id', async (req, res) => {
    res.json(await invernaderoService.obtener(req.params.id, req.usuario.id));
  });

  router.post('/', async (req, res) => {
    const creado = await invernaderoService.crear(req.body, req.usuario.id);
    res.status(201).location(`/api/invernaderos/${creado.id}`).json(creado);
  });

  router.put('/:id', async (req, res) => {
    res.json(await invernaderoService.reemplazar(req.params.id, req.body, req.usuario.id));
  });

  router.patch('/:id', async (req, res) => {
    res.json(await invernaderoService.modificar(req.params.id, req.body, req.usuario.id));
  });

  router.delete('/:id', async (req, res) => {
    await invernaderoService.eliminar(req.params.id, req.usuario.id);
    res.status(204).end();
  });

  return router;
}

module.exports = crearRouterInvernaderos;