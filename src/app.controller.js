import noteRouter from "./module/note/note.controller.js";
import userRouter from "./module/user/user.controller.js";
import DBconnection from "./db/connection.js"
import { nodeEnv } from "./config/config.service.js";

export default async (app)=>{
    await DBconnection();

    
    app.get('/', (req, res) => res.send('Hello World!'));
    app.use("/user" ,userRouter)
    app.use("/note" ,noteRouter)
    app.use((err , req , res , next)=>{
        res.status(err.cause || 500).json({
            msg: err.message,
            stack : nodeEnv == "development" ? err.stack : null
        })
    })
};