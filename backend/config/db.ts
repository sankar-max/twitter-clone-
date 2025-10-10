import mongoose from "mongoose"
import { ENV } from "./env"

export const connectDB = async () => {
  try {
    await mongoose.connect(ENV.MONGO_URL)
    console.log(`Data base is connected successFully ✅`)
  } catch (error) {
    console.log(`Error occurred while connecting to DB ❌`)
    process.exit(1)
  }
}
