const express=require('express')
const router=express.Router()
const {getproducts,updateproduct}=require('../controller/productcontroller')


router.get("/products",getproducts)

router.post('/products/:id',updateproduct)



module.exports=router
