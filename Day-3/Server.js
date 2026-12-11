const express = require('express')

const app = express()

app.get('/',(req,res)=>{
    res.send('This is an Home page')
})

app.get('/about',(req,res)=>{
    res.send("This is an About Page")
})

app.get('/data',(req,res)=>{
     res.send("indrajeet Veer")
})

app.listen(3000,()=>{
    console.log("The Server is running on the port 3000")
})