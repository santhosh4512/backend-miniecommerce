const express = require('express');
const router = express.Router();

const Order = require('../models/ordermodel');


router.post('/order', async(req,res)=>{


    try{


        const order = await Order.create({


            cartitems:req.body.cartitems,


            amount:req.body.amount,


            status:"Processing"


        });



        res.json({

            success:true,

            order

        });


    }
    catch(error){


        res.status(500).json({

            success:false,

            message:error.message

        });


    }


});



module.exports = router;