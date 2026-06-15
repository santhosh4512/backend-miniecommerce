const productmodel=require('../models/productmodel');

//get products api - /api/v1/products
exports.getproducts= async (req,res,next)=>{
   const query = req.query.keyword?{ name:{ 
        $regex:req.query.keyword,
        $options:'i'
    }}:{}

  const products= await productmodel.find(query);


    res.json({
        success:true,
       products
    })
}

//get single products api - /api/v1/products/id
exports.getSingleproducts=async (req,res,next)=>{
    try{
            const product = await productmodel.findById(req.params.id);

    res.json({
        success:true,
        product
    })
    } catch(error){
        res.json({
            success:false,
            message:'unable to get product with that id'

        })
    }
     
}