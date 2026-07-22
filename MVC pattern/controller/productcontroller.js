const Product=require('../model/productModel')

//business Logic

const getproducts=async(req,res)=>{
    try{
        const allProducts=await Product.find();

        if(!allProducts || allProducts.length===0){
            res.json({
                message:"There is no Product"
            })
        }

        //i f we have more than one product
        res.status(200).json({
            success:true,
            products:allProducts
        })
    }
    catch(err){
        res.status(500).json({
            success:false,
            message:"Internal server error"
        })
    }
}


const createproducts=async(req,res)=>{
    try{
        const{name,price,description,category} =req.body;
        const newproduct=new Product({name,price,description,category});
        await newproduct.save();
        res.status(200).json({
            product:newproduct
        })
    }
    catch(err){
        res.status(500).json({
            success:false,
            message:"Internal server error"
        })
    }
}


const updateproduct=async(req,res)=>{
    try{
        const {id} =req.params
        const {name,price,description,category}=req.body;

        const updatedproducts=Product.findByIdAndUpdate({id},name,price,description,category,{new:true});

        res.status(200).json({
            success:true,
            product:updatedproducts
        })
    }
    catch(error){
        res.status(500).json({
            success:false,
            message:"Internl seerver error"
        })
    }
}
module.exports={getproducts,updateproduct}