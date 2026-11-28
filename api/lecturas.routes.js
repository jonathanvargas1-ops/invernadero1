const express = require('express');/* se trae exress */

const crear_routerlectura = (servicio) => {const router = express.Router();
router.get('/', async (req, res) =>  /* cuado llegue get , api , lecturas */
{const lecturas = await servicio.listar();/* pidele lecturas al servicio */
    res.json(lecturas);}); /* responde con 200 */

    return router;

};

module.exports = crear_routerlectura;/* se exporta la funcion para que se pueda usar en otro archivo */