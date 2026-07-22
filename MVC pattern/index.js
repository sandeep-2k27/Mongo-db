const express=require('express')
const app=express()
const dotenv=require('dotenv')
const connectDB=require('./config/db')
app.use(express.json())
const productRoutes=require('./routes/productRoutes')

dotenv.config() //load 
connectDB() //connecting to database 

app.get('/',(req,res)=>{
    console.log("get request prapt hui")
})

app.use('/api',productRoutes)

app.listen(process.env.PORT,()=>{
    console.log("Backend chalu ho gayi hai")
})