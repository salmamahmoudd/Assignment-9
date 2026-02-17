import jwt from "jsonwebtoken"
import { tokenSign } from "../../config/config.service.js"
export let auth = async (req , res , next)=>{
try{
    let {authorization} = req.headers
    console.log(authorization);
    let token = authorization?.split(" ")
    if(token?.[0] !== "Bearer"){
        throw new Error("invalid token")
    }
    let data = jwt.verify(token[1] , tokenSign)
    let user = await userModel.findById(data.id)
    req.user = user
    next()
}catch(err){
    console.log(err.message);
    console.log(err.stack);
    throw new Error("invalid token")
    
    
}
}
    