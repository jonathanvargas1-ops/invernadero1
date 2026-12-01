const  express = require('express');/* se trae express */
const crear_routersensores = (servicio) => {const router = express.Router();/* se crea el router */     

router.get('/', async (req, res) => {const sensores = await servicio.listar();
    res.json(sensores);})

    router.get('/:id', async (req, res) => {const sensor = await servicio.buscar(req.params.id);/* buscar un sensor específico */
    res.json(sensor);})

    router.post('/', async (req, res) => {const sensorcreado = await servicio.crear(req.body);/* crear un sensor */
        res.location(`/api/sensores/${sensorcreado.id}`).status(201).json(sensorcreado);/* se devuelve el sensor creado y la ubicación del recurso */
    });

router.put('/:id', async (req, res) => {
  const sensor = await servicio.remplazar(req.params.id, req.body);/* para cambiar un sensor entero */
  res.json(sensor);
});
    router.patch('/:id', async (req, res) => {
  const sensor = await servicio.modificar(req.params.id, req.body); /* para modificar parcialmente un sensor, solo una parte */
  res.json(sensor);
});

router.delete('/:id', async (req, res) => {
  await servicio.eliminar(req.params.id);/* para borrar un sensor */
  res.sendStatus(204);
});
    
return router;
};
module.exports = crear_routersensores;/* se exporta la funcion para que se pueda usar en otro archivo */

