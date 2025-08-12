import "reflect-metadata";
import express from "express";
import { json } from "body-parser";
const app = express();
app.use(json());
app.get('/health', (req,res)=>res.json({ok:true}));
const PORT = process.env.PORT || 4000;
app.listen(PORT, ()=>console.log('Server up', PORT));
