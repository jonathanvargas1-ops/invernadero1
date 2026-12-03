const monggoose = require ('mongoose');

const esquema= new monggoose.Schema({

fecha:{
    type: String,
    required:[true,'la fecha es obligatoria'],
    trim: true,
    maxlength: [10,'la fecha no puede tener mas de 10 caracteres'],
    },

    sensor:{
        type: String,
        required:[true,'el sensor es obligatorio'],
        trim: true,
        maxlength: [50,'el sensor no puede tener mas de 50 caracteres'],
    },

    valor:{
        type: Number,
        required:[true,'el valor es obligatorio'],
        
    },
});

module.exports = monggoose.model('Lectura', esquema);