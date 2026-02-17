import { configDotenv } from "dotenv";
import path from "node:path";

export let nodeEnv = process.env.NODE_ENV;

configDotenv({path: path.resolve(`./src/config/.env.${nodeEnv}`)});

export let port = process.env.port

export let dbUri = process.env.DB

export let tokenSign = process.env.TOKEN_SECRET

export let bearer = process.env.BEARER