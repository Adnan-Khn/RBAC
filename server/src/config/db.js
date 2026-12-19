import mongoose from "mongoose"
import { config } from "./config.js"

async function connectDB() {
    try {
        await mongoose.connect(config.MONGODB_URI)
        console.log("Database connection was successful")
    } catch (error) {
        console.log("Error while connecting to DB : ",error.message)
    }    
}

export {connectDB}