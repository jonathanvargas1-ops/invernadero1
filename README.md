# Mi invernadero
Página web para administrar un invernadero: sus cultivos, sus sensores y las lecturas de los sensores. Un administrador puede gestionar los usuarios y ver estadísticas generales. Los datos se guardan en MongoDB a través de una API REST.

## IP elástica

http://98.88.224.89/

## Usuario de prueba

Para entrar a la página publicada como administrador:

- Correo: `admin@invernadero.cl`
- Contraseña: `admin12345`
- Rol: admin

## Video de presentación
https://drive.google.com/drive/folders/1jVW2aWVliEGXyzt3cq18Rnx8387bqs9O

## Instalación y cómo se corre

### En línea (EC2)

La API corre en la EC2 como servicio systemd (`invernadero-api`) detrás de nginx, el cual sirve el frontend desde `public/` en `/` y redirige `/api/` a la API.

1. Entrar a http://98.88.224.89/login.html
2. Iniciar sesión con el usuario de prueba (`admin@invernadero.cl` / `admin12345`).

### En el computador

1. Descargar el repositorio y entrar a la carpeta:
   ```bash
   git clone https://github.com/jonathanvargas1-ops/invernadero1.git
   cd invernadero1
   ```
2. Tener MongoDB corriendo en `127.0.0.1:27017`.
3. Copiar `.env.example` a `.env` y poner un `JWT_SECRET`:
   ```bash
   cp .env.example .env
   ```
4. Instalar las dependencias:
   ```bash
   npm ci
   ```
5. Iniciar el servidor:
   ```bash
   npm start
   ```
6. Abrir http://localhost:8001/login.html en el navegador e iniciar sesión.

## Variables de entorno

La plantilla está en `.env.example` (sin valores secretos reales):

- `PORT`: Puerto de la API (8001).
- `MONGODB_URI`: Dirección de la base de datos (`mongodb://127.0.0.1:27017/invernadero`).
- `JWT_SECRET`: Secreto para firmar los tokens. No se sube al repo.
- `JWT_EXPIRA`: Cuánto dura el token (1h).

## Catálogo de endpoints

Todas las respuestas son JSON y los errores tienen la forma `{ "error": "..." }`. Las rutas con token devuelven 401 si falta, es inválido o venció.

### Autenticación

| Método | URL | Cuerpo | Éxito | Errores | Auth |
|---|---|---|---|---|---|
| POST | /api/auth/registro | {correo, clave, nombre} | 201 usuario | 400, 409 correo repetido | no |
| POST | /api/auth/login | {correo, clave} | 200 {token, usuario} | 400, 401 credenciales | no |

### Sensores

| Método | URL | Cuerpo | Éxito | Errores | Auth |
|---|---|---|---|---|---|
| GET | /api/sensores | | 200 lista | 401 | sí |
| GET | /api/sensores/:id | | 200 sensor | 400, 401, 404 | sí |
| POST | /api/sensores | {tipo, estado} | 201 Location | 400, 401 | sí |
| PUT | /api/sensores/:id | {tipo, estado} | 200 | 400, 401, 404 | sí |
| PATCH | /api/sensores/:id | {tipo} y/o {estado} | 200 | 400, 401, 404 | sí |
| DELETE | /api/sensores/:id | | 204 | 400, 401, 404 | sí |

### Lecturas

| Método | URL | Cuerpo | Éxito | Errores | Auth |
|---|---|---|---|---|---|
| GET | /api/lecturas | | 200 lista | 401 | sí |

### Cultivos

| Método | URL | Cuerpo | Éxito | Errores | Auth |
|---|---|---|---|---|---|
| GET | /api/cultivos | | 200 lista | 401 | sí |
| GET | /api/cultivos/:id | | 200 cultivo | 400, 401, 403 otro dueño, 404 | sí |
| POST | /api/cultivos | {nombre, tipo, estado} | 201 Location | 400, 401, 409 nombre repetido | sí |
| PUT | /api/cultivos/:id | {nombre, tipo, estado} | 200 | 400, 401, 403 otro dueño, 404, 409 | sí |
| PATCH | /api/cultivos/:id | {nombre}, {tipo} y/o {estado} | 200 | 400, 401, 403 otro dueño, 404, 409 | sí |
| DELETE | /api/cultivos/:id | | 204 | 400, 401, 403 otro dueño, 404 | sí |

### Invernaderos

| Método | URL | Cuerpo | Éxito | Errores | Auth |
|---|---|---|---|---|---|
| GET | /api/invernaderos | | 200 lista | 401 | sí |
| GET | /api/invernaderos/:id | | 200 invernadero | 400, 401, 403 otro dueño, 404 | sí |
| POST | /api/invernaderos | {nombre, zona, direccion, estado} | 201 Location | 400, 401, 409 nombre repetido | sí |
| PUT | /api/invernaderos/:id | {nombre, zona, direccion, estado} | 200 | 400, 401, 403 otro dueño, 404, 409 | sí |
| PATCH | /api/invernaderos/:id | {nombre}, {zona}, {direccion} y/o {estado} | 200 | 400, 401, 403 otro dueño, 404, 409 | sí |
| DELETE | /api/invernaderos/:id | | 204 | 400, 401, 403 otro dueño, 404 | sí |

### Usuarios

| Método | URL | Cuerpo | Éxito | Errores | Auth |
|---|---|---|---|---|---|
| GET | /api/usuarios | | 200 lista | 401 | sí |
| GET | /api/usuarios/:id | | 200 usuario | 400, 401, 404 | sí |
| POST | /api/usuarios | {nombre, correo, clave, rol} | 201 Location | 400, 401, 409 correo repetido | sí |
| PUT | /api/usuarios/:id | {nombre, correo, clave, rol} | 200 | 400, 401, 404, 409 correo repetido | sí |
| PATCH | /api/usuarios/:id | {nombre}, {correo}, {clave} y/o {rol} | 200 | 400, 401, 404, 409 correo repetido | sí |
| DELETE | /api/usuarios/:id | | 204 | 400, 401, 404 | sí |

## Arquitectura

```
[ Navegador ] --> [ nginx :80 ] --/api/--> [ API :8001: rutas -> servicios -> repositorios -> modelos ] --> [ MongoDB :27017 ]
                       +--/--> [ public/: HTML, CSS y JS ]
```

## Mapa de dominios

Cada dominio está separado en 4 partes: la **vista** (HTML), el **controlador** (conecta la vista con Alpine), el **servicio** (las reglas) y el **repositorio** (guarda y lee los datos desde la API).

### Sensores
- Vista: `sensores.html`
- Controlador: `js/controladores/SensorController.js` y `js/controladores/FilaSensorController.js`
- Servicio: `js/servicios/SensorService.js`
- Repositorio: `js/repositorios/SensorRepository.js` y `js/repositorios/ApiSensorRepository.js`

### Lecturas
- Vista: `sensores.html`
- Controlador: `js/controladores/LecturaController.js`
- Servicio: `js/servicios/LecturaService.js`
- Repositorio: `js/repositorios/LecturaRepository.js` y `js/repositorios/ApiLecturaRepository.js`

### Cultivos
- Vista: `cultivos.html`
- Controlador: `js/controladores/CultivoController.js`
- Servicio: `js/servicios/CultivoService.js`
- Repositorio: `js/repositorios/CultivoRepository.js` y `js/repositorios/ApiCultivoRepository.js`

### Invernadero
- Vista: `invernadero.html`
- Controlador: `js/controladores/InvernaderoController.js`
- Servicio: `js/servicios/InvernaderoService.js`
- Repositorio: `js/repositorios/invernaderoRepository.js` y `js/repositorios/ApiInvernaderoRepository.js`

### Usuarios
- Vista: `login.html` y `admin_usuarios.html`
- Controlador: `js/controladores/LoginController.js`, `js/controladores/adminUsuariosController.js` y `js/controladores/FilaUsuarioController.js`
- Servicio: `js/servicios/UsuarioService.js`
- Repositorio: `js/repositorios/UsuarioRepository.js` y `js/repositorios/ApiUsuarioRepository.js`

### Estadística
- Vista: `admin_estadistica.html`
- Controlador: `js/controladores/adminEstadisticaController.js`
- Servicio: `js/servicios/EstadisticaService.js`
- Repositorio: usa los de usuarios, sensores y cultivos

### Otros archivos
- `js/app.js`: el único archivo que crea los repositorios y servicios, y registra los controladores.
- `js/repositorios/ApiClient.js`: hace los fetch con el token para cultivos e invernaderos.
- `js/controladores/conexionController.js`: muestra un aviso cuando no hay internet.
- `manifest.json` y `sw.js`: permiten instalar la página como app y usarla sin conexión.

## Páginas

- `login.html`: inicio de sesión.
- `invernadero.html`: datos del invernadero y resumen.
- `cultivos.html`: agregar, editar y eliminar cultivos.
- `sensores.html`: agregar, editar y eliminar sensores, ver lecturas y gráfico.
- `admin_usuarios.html`: agregar, editar y eliminar usuarios.
- `admin_estadistica.html`: totales del sistema.