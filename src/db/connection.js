import mongoose from "mongoose";
import { dbUri } from "./../config/config.service.js"


export default async ()=>{
    await mongoose.connect(dbUri).then(()=>{
    console.log("Connected to DB");    
}).catch((err)=>{
    console.log("Error connecting to DB", err);    
})
}