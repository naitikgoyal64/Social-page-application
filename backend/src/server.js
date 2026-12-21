import dotenv from 'dotenv'
dotenv.config({
    path: './.env'
})

import mongoose from 'mongoose'
import { app } from './app.js'
import { connectDB } from './db/index.js'

const port = process.env.PORT || 3000;

connectDB()
    .then(
        app.listen(port,()=> {
            console.log(`Server is connected to ${port}`)
        })
    )
    .catch((error)=>{
        console.log("MongoDB is not connected successfully",error)
    })


