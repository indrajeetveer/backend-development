const express =require('express')

const app = express()  // server instance create krna

app.get('/',(req,res)=>{
    res.send("Hello World")
})

app.get('/user',(req,res)=>{
    res.send("User is found")
})

app.get('/userdata',function(req,res){
    res.send("1.Indrajeet Veer")
})

app.get('/home',(req,res)=>{
    res.send("This is an home page")
})

app.listen(3000) // server start krna