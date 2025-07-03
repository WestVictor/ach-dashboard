import mongoose from "mongoose"
import { MONGODB_URI } from "./shared";

export const connectMongoDB = async () => {
    try {
        await mongoose.connect(MONGODB_URI);
        console.log("Connected to mongoDB")
    } catch (error) {
        console.log("An error occured: ", error)
    }
    
}