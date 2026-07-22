/*Types of requests are given below-----
1. put --> used to fetch 
2. post --> used to create 
3. put --> used to update
4. delete --> used to delete*/

  const express =require('express')
  const app= express()
  const PORT=3000

//Import ki item router ki file
const hello =require('./routes/items')
//load into the application
app.use('/api',hello)

app.listen(PORT,()=>{
    console.log("Backend shuru ho gayi hai")
})