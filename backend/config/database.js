import mongoose from "mongoose";

const connectDB = async () => {
  try {
    const mongoUri = process.env.MONGODB_URI || "mongodb://localhost:27017/EasyCart_DB";   

    await mongoose.connect(mongoUri);
    console.log("MongoDB connected");
    return true;
  } 
  catch (error) {
    console.error("MongoDB connection error:", error.message);
  }
}