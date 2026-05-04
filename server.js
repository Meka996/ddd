const express = require("express");
const fs = require("fs");
const app = express();

app.use(express.json({limit:"1mb"}));

// health check
app.get("/", (req,res)=>{
    res.send("Server is running");
});

// receive data
app.post("/log", (req,res)=>{
    const data = req.body;

    const log = `[${new Date().toISOString()}] ${JSON.stringify(data)}\n`;

    fs.appendFile("logs.txt", log, (err)=>{
        if(err){
            console.log("Error writing log");
            return res.status(500).send("fail");
        }
    });

    console.log("Received:", data);

    res.send("ok");
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, ()=>{
    console.log("Server running on port " + PORT);
});