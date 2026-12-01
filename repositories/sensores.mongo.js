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

    async crear(sensor){
        const doc = await Sensor.create(sensor);
        return limpiar_sensor(doc);
    }

    async actualizar(id, cambios ){
        const doc = await Sensor.findByIdAndUpdate(id,cambios, {returnDocument: 'after' , runValidators: true});
        /* returndocument devuelve e sensor como quedo despuesd el cambio ,
        runvalidators revisa las reglas del esquema , pq mgonse revisa las reglas solo al crear  */
        return limpiar_sensor(doc);
    }

    async eliminar(id){
        const doc = await Sensor.findByIdAndDelete(id);
        return limpiar_sensor(doc);
    }
}

module.exports = { SensoresRepositoryMongo };
