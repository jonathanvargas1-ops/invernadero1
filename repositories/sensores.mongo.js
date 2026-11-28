const Sensor = require('../models/sensor.model');
/* traemos el archivo del modelo */
/* doc es el documento que devolvio mongodb el cual tiene muchas cosas que no necesito asi que aqui solo tomo lo que necesito  */
const limpiar_sensor = (doc) => doc &&{
    id: doc.id,
    tipo: doc.tipo,
    estado: doc.estado

};

class SensoresRepositoryMongo{

    async listar(){
        const docs= await Sensor.find();/* guarda lista de los sensores que vienen de db , pero sucios  */
        const sensoresLimpios = [];
        for (const doc of docs) {
            sensoresLimpios.push(limpiar_sensor(doc));/* limpia los sensores y los guarda en un array */
        }
        return sensoresLimpios;
    }

    async buscar (id){
        const doc = await Sensor.findById(id);      
        return limpiar_sensor(doc);
        /* trae solo un sensor */
    }
}
