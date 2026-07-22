import mongoose from "mongoose";
import dotenv from "dotenv";

dotenv.config();
const MONGO_URI = process.env.MONGO_URI

console.log(MONGO_URI);


mongoose
  .connect(MONGO_URI)
  .then(() => {
    console.log("Connected");
    process.exit(0);
  })
  .catch(err => {
    console.error("connection failed", err);
    process.exit(1);
  });