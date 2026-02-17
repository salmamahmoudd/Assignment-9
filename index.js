import express  from 'express'
import { port }  from './src/config/config.service.js'
import bootstrap from "./src/app.controller.js"

const app = express()

app.use(express.json())


await bootstrap(app)

app.listen(port, () => console.log(`Example app listening on port ${port}!`))