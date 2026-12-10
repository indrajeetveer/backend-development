const express = require('express')

const app = express()

app.get('/',(req,res)=>{
    console.log('This is an Home page')
})

app.listen(3000)