const express=require('express')
const router=express.Router() 


router.get("/",(req,res)=>{
res.send("Hello world")
//res.sendFile('./dummy.html',{root:__dirname})
})

router.post("/item",(req,res)=>{
res.send("Hello world")
})

router.put("/item/:id",(req,res)=>{
res.send("Hello world")
})

router.delete("/item/:id",(req,res)=>{
res.send("Hello World")
})

module.exports=router