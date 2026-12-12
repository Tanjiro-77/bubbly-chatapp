import mongoose from "mongoose";
import dotenv from "dotenv";
import { getMongoUri } from "./env";

dotenv.config();

const connectDB = async (): Promise<void> => {
    const uri = getMongoUri();
    if (!uri) {
        throw new Error("MONGO_URI / MONGODB_URI environment variable is missing");
    }

    const isProd = process.env.NODE_ENV === "production";
    try {
        await mongoose.connect(uri, {
            tls: uri.startsWith("mongodb+srv://") || isProd ? true : undefined,
        });
    } catch (error) {
        console.error("MongoDB connection error:", error instanceof Error ? error.message : "Unknown error");
        throw error;
    }
};

export default connectDB;
