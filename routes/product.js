const express=require('express');
const { getproducts, getSingleproducts } = require('../controller/productcontroller');

const router=express.Router();

router.route('/products').get(getproducts);

// THIS IS THE FIX
router.route('/product/:id').get(getSingleproducts);

module.exports=router;