const express=require('express')  //Here we include express in this file
const app=express()               //Here we initalize a app with express

const PORT=3000

app.get('/',(req,res)=>{
    res.send("Hello sandeep get Call recieve hui hai")
})
app.listen(PORT,()=>{
    console.log("Backend chalu ho gaya hai")
})