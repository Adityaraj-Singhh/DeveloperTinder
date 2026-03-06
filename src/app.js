const express = require("express");

const app = express();


// app.use("/example",(req,res)=>{ //In app.use all the types of http requests work
//     res.send("Hello, I am from parallel universe");
// })

// app.use("/test",(req,res)=>{
//     res.send("Hello I am the world's best tester");
// })

app.get("/user/:userId/:password",(req,res)=>{
    console.log(req.params);
    res.send("Hello I am from GET request");
})

app.listen(7777,()=>{
    console.log("The app is listening on port number 7777");
})