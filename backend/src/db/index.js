import mongoose from 'mongoose'
import { DB_NAME } from '../constants.js'

const connectDB = async () => {
    try {
        await mongoose.connect(`${process.env.MONGODB_URL}/${DB_NAME}`)
        console.log("MongoDB is connected successfully")
    } catch (error) {
        console.log("MongoDB connection error", error)
        throw error
    }}

export { connectDB }