const mongoose = require('mongoose');


const orderschema = new mongoose.Schema({

    cartitems:Array,

    amount:Number,

    status:{
        type:String,
        default:"Processing"
    },

    createdAt:{
        type:Date,
        default:Date.now
    }

});


const ordermodel = mongoose.model(
    'order',
    orderschema
);


module.exports = ordermodel;