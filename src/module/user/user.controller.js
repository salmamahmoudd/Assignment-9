import { Router } from "express";
import * as us from "./user.service.js"
import { auth } from "../../common/middleware/auth.js";

let userRouter = Router()

userRouter.post("/signup", us.createUser)
userRouter.post("/login", us.login)
userRouter.delete("/:id", us.deleteUser)
userRouter.patch("/", auth,  us.updateUser)
userRouter.get("/",  us.getUser)
export default userRouter