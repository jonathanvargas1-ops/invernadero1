/*se trae a mogoose  */
const mongoose = require('mongoose');

const esquema= new mongoose.Schema({
     tipo:{
        type: String,
        required: [true, 'El tipo es obligatorio'],
        trim: true,/* borra los espacios en blanco al inicio y al final */
        maxlength: [50, 'El tipo no puede superar los 50 caracteres']
     },

     estado:{
        type: String,
        enum:{ values: ['activo', 'inactivo'], message: 'El estado debe ser activo o inactivo' },

        default: 'inactivo'
     },
});

module.exports = mongoose.model('Sensor', esquema);/* con esto ya se crea el modelo y las funciones para hablar con la base de datos 
, esto vive en node_modules , mongoose.model recibe estos parametros y crea un modelo con las funciones necesarias y ajustadas para el sensor que se usaran para repositories */