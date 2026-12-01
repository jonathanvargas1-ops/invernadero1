const express = require('express');
const { manejarErrores} = require('./errores');/* trae archivo directo de errores.js y saca manejarErroress */
const app = express(); 

app.use((req,res,next)=>{console.log (req.method, req.url);
 next();   
});

app.use(express.json()); /* lee la solicitud y la convierte en un objeto de JavaScript para poder usarla en el servidor */
app.use(express.static('public'));

const{SensoresRepositoryMongo} = require('./repositories/sensores.mongo');/* se trae el repositorio de sensores */
const {SensoresService} = require('./services/sensores.service');/* se trae el servicio de sensores */

const crear_routersensores = require('./api/sensores.routes');/* se trae el router de sensores */

const repositorio_sensores = new SensoresRepositoryMongo();
const servicio_sensores = new SensoresService(repositorio_sensores);
app.use('/api/sensores', crear_routersensores(servicio_sensores));

const {LecturasRepositoryMongo} = require('./repositories/lectura.mongo');
const {LecturaService} = require('./services/lectura.service');
const crear_routerlectura = require('./api/lecturas.routes');
const repositorio_lectura = new LecturasRepositoryMongo();
const servicio_lectura = new LecturaService(repositorio_lectura);
app.use('/api/lecturas', crear_routerlectura(servicio_lectura));  

/* aqui se inyectara repositorioa en el servicio 
junto conn la creacion de un router? que le pasare el servicio  */

app.use((req, res) => {
  res.status(404).json({ error: `No existe ${req.method} ${req.url}` });
}
);

app.use(manejarErrores);/* se pone al final para que se ejecute despues de todas las rutas y middlewares */

module.exports = app;
