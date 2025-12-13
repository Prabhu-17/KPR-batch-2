const express=require('express')
const connectDb = require('./config/db')
const Users=require('./models/user.model')
const userRoutes=require('./routes/user.routes')
const app=express()
connectDb()
app.use(express.json())

app.use("/api",userRoutes)
app.get('/',(req,res)=>{
    res.send("Hi from node js");
})
app.listen(4000,()=>{
    console.log("server running on localhost 4000");
})