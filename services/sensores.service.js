/* traemos el archivo de errores */
const{ErrorApi} = require('../errores');
const Estados = ['activo', 'inactivo'];

function validartipovalido(tipo){
    if(typeof tipo !== 'string' || !tipo.trim()){
        throw new ErrorApi(400, 'El tipo debe ser obligatorio');
    }
}/* validamos el tipo , si es string o esta vacio  */

function validarEstadoValido(estado){
    if(!Estados.includes(estado)){
        throw new ErrorApi(400, `El estado debe estar activo o inactivo`);
    }/* validamos qu esl estado sea uno de los vlidos  */
}

class SensoresService{
    constructor(repositorio){
        this.repositorio = repositorio;
    }
    async listar(){
        return this.repositorio.listar();
    }

    async buscar(id){
        const sensor = await this.repositorio.buscar(id);
        if(!sensor){
            throw new ErrorApi(404, `No se encontro un sensor con el id ${id}`);
        }
        return sensor;  
    }
    async crear(datos={}){
        validartipovalido(datos.tipo);/* revisa que el tipo sea válido */

      if(datos.estado !== undefined){/* aqui si el dato se nos mando , se revisa */
            validarEstadoValido(datos.estado);
        }
        const sensornuevo = {
            tipo: datos.tipo,/* se arma el sensor solo con lo permitido */
            estado:datos.estado,
        };
        const sensorcreado = await this.repositorio.crear(sensornuevo);/* el repositorio lo guarda */
        return sensorcreado;
    }

    async remplazar(id, datos={}){
        validartipovalido(datos.tipo); /* si tipo no es valido manda 400 */
        
        let estado = datos.estado;/* aqui guardo el estado que llego , pq puede no venir devuelta */
        if(estado=== undefined){/* y aqui ya si no vino , le pongo valor defecto que es inactivo */
        estado = 'inactivo';
        }
        validarEstadoValido(estado);/* vino pero es inavalido  */

        const sensorcompleto ={tipo: datos.tipo, estado: estado};/* se arma el sensor completo */

        const sensoractualizado = await this.repositorio.actualizar(id, sensorcompleto);/* se remplaza el sensor */
        if(!sensoractualizado){/* si no existe el id */
            throw new ErrorApi(404, `No se encontro un sensor con el id ${id}`);
        }
        return sensoractualizado;
    }


    async modificar(id, cambios={}){
    const cambiosvalidos = {};/* aqui se juntan los cambios que vienen y son validos  */

        if(cambios.tipo !== undefined){
            validartipovalido(cambios.tipo); /*si vino el tipo , se revisa y se agrega */
            cambiosvalidos.tipo = cambios.tipo;
        }

        if(cambios.estado !== undefined){
            validarEstadoValido(cambios.estado);/* lo mismo pero con estado */
            cambiosvalidos.estado = cambios.estado;
        }

        if (Object.keys(cambiosvalidos).length === 0) {
            throw new ErrorApi(400, 'No se proporcionaron cambios válidos');/* si no vino cambios arrojar error 400 */
        }

        const sensoractualizado = await this.repositorio.actualizar(id, cambiosvalidos);/* repository aolique cambios */
        if(!sensoractualizado){/* si no existe el id */
            throw new ErrorApi(404, `No se encontro un sensor con el id ${id}`);
        }
        return sensoractualizado;
}


async eliminar(id){
    const sensoreliminado = await this.repositorio.eliminar(id);
    if(!sensoreliminado){/* si no existe el id */
        throw new ErrorApi(404, `No se encontro un sensor con el id ${id}`);
    }   
}
}

module.exports = { SensoresService };
