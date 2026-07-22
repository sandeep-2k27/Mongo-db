const express =require('express')
const app=express()
const PORT=3000

const vkjvy=require('./db')   //we can also give another name connectDB

const user=require('./routes/users')

app.use('/api',user)

//connect to database
vkjvy();

app.get('/',(req,res)=>{
    console.log("I am inside home page router handler")
    res.send("Hello welcome sandeep in google")
})

app.listen(PORT,()=>{
    console.log("BAckend chalu ho gayi hai")
})