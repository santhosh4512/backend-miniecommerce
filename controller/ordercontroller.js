const ordermodel = require('../models/ordermodel');
const productmodel = require('../models/productmodel');


exports.createorder = async(req,res,next)=>{


    try{


        const cartitems = req.body.cartitems;


        const amount = Number(
            cartitems.reduce(
                (acc,item)=>
                acc + item.product.price * item.qty,
                0
            ).toFixed(2)
        );


        const status = "pending";



        const order = await ordermodel.create({

            cartitems,
            amount,
            status

        });



        // STOCK UPDATE

        for(let item of cartitems){


            console.log(item.product._id);
            console.log(item.qty);



            const product = await productmodel.findById(
                item.product._id
            );


            if(product){


                product.stock = product.stock - item.qty;


                await product.save();


                console.log("stock updated");

            }
            else{

                console.log("product not found");

            }


        }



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


}