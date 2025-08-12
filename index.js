import express from "express";
import superheroes from "superheroes";

const app = express();
const port = 3000;

app.use("/",(req,res)=>{
    const name = superheroes.random();
    res.send(`<h1>Behold, i am ${name}!</h1>`);
});

app.listen(port,()=>{
    console.log(`server is running on ${port}`);
});