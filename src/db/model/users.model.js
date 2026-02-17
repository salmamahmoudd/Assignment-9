import mongoose from "mongoose";
import bcrypt from "bcryptjs"

let userSchema = new mongoose.Schema({
    name :{
        type:String,
        required:true,
        trim:true
    },
    email:{
        type:String,
        required:true,
        trim:true,
        unique:true
    },
    password:{
        type:String,
        required:true
    },
    phone:{
        type:String,
        required:true,
        unique:true
    },
    age:{
        type:Number,
        min: 18,
        max: 60
    }
},{
    timestamps:true
})

userSchema.pre("save", async function(){
    if(this.isModified("password")){
        this.password = bcrypt.hashSync(this.password,10)
    }
})

userSchema.pre("deleteOne", {document: true, query: false} , async function(){
         console.log(this , "doc");         
})



export let userModel = mongoose.model("user", userSchema)