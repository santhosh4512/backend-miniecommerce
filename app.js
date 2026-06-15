const express = require('express');
const app = express();

const dotenv = require('dotenv');
const path = require('path');
const cors = require("cors");


const connectdatabase = require('./config/connectdatabase');


dotenv.config({

    path:path.join(__dirname,'config','config.env')

});


connectdatabase();



const products = require('./routes/product');

const orders = require('./routes/order');


app.use(express.json());
app.use(express.urlencoded({extended:true}));

app.use(cors());


// images

app.use(express.static(
    path.join(__dirname,'public')
));



// routes

app.use('/api/v1',products);

app.use('/api/v1',orders);




app.listen(process.env.PORT,()=>{

    console.log(
        `server listening to port ${process.env.PORT}`
    );

});