import {config } from 'dotenv';
import env from "env-var";


config()

const PORT = env.get('PORT').default('5000').asPortNumber()

console.log (PORT)
console.log (process.env.PORT)
console.log (process.env.NAME)
console.log (process.env.TOKEN)
