const app = require('./src/app')


app.get('/',(req,res)=>{
    res.send("The data is get from the serve ")
})

app.listen(3000,()=>{
    console.log("The Server run on the port 3000")
})