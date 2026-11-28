const monggoose = requiere ('mongoose');

const esquema= new monggoose.Schema({

fecha:{
    type: String,
    required:[true,'la fecha es obligatoria'],
    trim: true,
    },

    sensor:{
        type: String,
        required:[true,'el sensor es obligatorio'],
        trim: true,
    },

    valor:{
        type: Number,
        required:[true,'el valor es obligatorio'],
        trim: true,
    },
});

module.exports = monggoose.model('Lectura', esquema);