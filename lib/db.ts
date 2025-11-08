import mongoose from "mongoose";

const MONGODB_URI = process.env.MONGODB_URI || "";


export const connectToDatabase = async () => {
    try{
        await mongoose.connect(MONGODB_URI);
        console.log("Connected to database successfully");
    }
    catch(err){
console.error("Failed to connect to database", err);
    }
}

