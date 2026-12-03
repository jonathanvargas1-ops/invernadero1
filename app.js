const express = require('express');
const { manejarErrores} = require('./errores');/* trae archivo directo de errores.js y saca manejarErroress */
const verificarToken = require('./middleware/auth');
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
app.use('/api/sensores', verificarToken, crear_routersensores(servicio_sensores));/* falta aqui */

const {LecturasRepositoryMongo} = require('./repositories/lectura.mongo');
const {LecturaService} = require('./services/lectura.service');
const crear_routerlectura = require('./api/lecturas.routes');
const repositorio_lectura = new LecturasRepositoryMongo();
const servicio_lectura = new LecturaService(repositorio_lectura);
app.use('/api/lecturas', verificarToken, crear_routerlectura(servicio_lectura));  /* falta aquie */

const { UsuarioRepositoryMongo } = require('./repositories/usuarios.mongo');
const { UsuariosService } = require('./services/usuarios.service');
const { AuthService } = require('./services/auth.service');
const crearRouterUsuarios = require('./api/usuarios.routes');
const crearRouterAuth = require('./api/auth.routes');

const usuarioRepo = new UsuarioRepositoryMongo();
const usuariosService = new UsuariosService(usuarioRepo);
const authService = new AuthService(usuarioRepo, {
  secreto: process.env.JWT_SECRET,
  expira: process.env.JWT_EXPIRA || '1h',
});

app.use('/api/usuarios',verificarToken, crearRouterUsuarios(usuariosService));
app.use('/api/auth', crearRouterAuth(authService));

const CultivoRepositoryMongo = require('./repositories/cultivo.mongo');
const InvernaderoRepositoryMongo = require('./repositories/invernaderos.mongo');
const CultivoService = require('./services/cultivo.service');
const InvernaderoService = require('./services/invernadero.service');
const crearRouterCultivos = require('./api/cultivo.routes');
const crearRouterInvernaderos = require('./api/invernaderos.routes');

const cultivoRepo = new CultivoRepositoryMongo();
const cultivoService = new CultivoService(cultivoRepo);
app.use('/api/cultivos', verificarToken, crearRouterCultivos(cultivoService));

const invernaderoRepo = new InvernaderoRepositoryMongo();
const invernaderoService = new InvernaderoService(invernaderoRepo);
app.use('/api/invernaderos', verificarToken, crearRouterInvernaderos(invernaderoService));

app.use((req, res) => {
  res.status(404).json({ error: `No existe ${req.method} ${req.url}` });
}
);

app.use(manejarErrores);/* se pone al final para que se ejecute despues de todas las rutas y middlewares */

module.exports = app;
