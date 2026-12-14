import mongoose from "mongoose";

export async function connectDatabase(): Promise<void> {

  const MONGO_URI = process.env.MONGO_URI;
  console.log(MONGO_URI)

  if(!MONGO_URI){
    throw new Error("MONGO_URI is not defined")
  }

  await mongoose.connect(MONGO_URI);

  console.log("MongoDB connected successfully")

}