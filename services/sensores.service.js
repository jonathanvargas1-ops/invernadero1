/* traemos el archivo de errores */
const{ErrorApi} = require('../errores');
const Estados = ['activo', 'inactivo'];

function validartipo(tipo){
    if(typeof tipo !== 'string' || !tipo.trim()){
        throw new ErrorApi(400, 'El tipo debe ser obligatorio');
    }
}/* validamos el tipo , si es string o esta vacio  */

function validarEstadoValido(estado){
    if(!Estados.includes(estado)){
        throw new ErrorApi(400, `El estado debe estar activo o inactivo`);
    }/* validamos qu esl estado sea uno de los vlidos  */
}
