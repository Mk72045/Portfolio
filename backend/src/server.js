import dns from "dns";
dns.setServers(["1.1.1.1", "8.8.8.8"]);

import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import dotenv from "dotenv";

import projectRoutes from "./routes/projects.js";
import contactRoutes from "./routes/contact.js";

dotenv.config();
const MONGO_URI = process.env.MONGO_URI;
const PORT = process.env.PORT || 5000;

// console.log(process.env.MONGO_URI);

const app = express();

// --- Middleware ---
app.use(cors({ origin: process.env.CLIENT_ORIGIN?.split(",") || "*" }));
app.use(express.json());

// --- Routes ---
app.use("/api/projects", projectRoutes);
app.use("/api/contact", contactRoutes);

app.get("/", (req, res) => {
  res.json({ status: "ok", message: "Portfolio API is running" });
});

// --- Connect to MongoDB, then start server ---
mongoose
  .connect(MONGO_URI)
  .then(() => {
    console.log("MongoDB connected");
    app.listen(PORT, () =>
      console.log(`Server running on http://localhost:${PORT}`),
    );
  })
  .catch((err) => {
    console.error("MongoDB connection failed:", err.message);
    process.exit(1);
  });

// const connection = async () => {
//   app.listen(Port, () => {
//     console.log("connected to port");
//   });

//   await mongoose.connect(Mongo_Url).then(() => {
//     console.log("mondgo is connected");
//   }).catch(() => {
//     console.log("mongo connection failed");
//   });
// };
