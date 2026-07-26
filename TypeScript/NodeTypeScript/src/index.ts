import express from "express";
import mongoose from "mongoose";



const app = express();
app.use(express.json());

const MONGO_URL = "";
mongoose.connect(MONGO_URL,{
    dbName: "test", 
}).then(()=>{
    console.log("MongoDB Connected");
})
.catch((err)=>{
    console.error("Error connecting to MongoDB:", err);
})

app.get("/", (req, res) => {
    res.send("Hello, TypeScript!");
})

app.listen(5000, ()=>{
    console.log("Server Running on Port 500");
})