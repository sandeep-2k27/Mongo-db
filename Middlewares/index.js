const express=require('express')
const app=express()

const PORT=3000

app.use(express.json())    //Loading middleware into the app, //inbuilt middleware hai ye

//middleware --login, auth , validation
const login=function(req,res,next){
    console.log("login krra hu")
    next();
}

app.use(login)   //Basically here we are loading it in our app

const auth=function(req,res,next){
    console.log("auth krra hu")
    next()
}

app.use(auth)

const validation =function(req,res,next){
    console.log("validationn check ho rha hai")
    next()
}

app.use(validation)

app.listen(PORT,()=>{
    console.log("backend chalu ho gayi hai")
})