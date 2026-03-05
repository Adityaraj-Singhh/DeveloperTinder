const express = require("express");

const app = express();


app.use("/example",(req,res)=>{
    res.send("Hello, I am from parallel universe");
})

app.use("/test",(req,res)=>{
    res.send("Hello I am the world's best tester");
})

app.listen(7777,()=>{
    console.log("The app is listening on port number 7777");
})