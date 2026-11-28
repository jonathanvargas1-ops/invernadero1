const express = require('express');/* se trae exress */

const crear_routerlectura = (servicio) => {const router = express.Router();
router.get('/', async (req, res) => {const lecturas = await servicio.listar();
    res.json(lecturas);})

}