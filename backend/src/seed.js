import dns from "dns";
dns.setServers(["1.1.1.1", "8.8.8.8"]);

import mongoose from "mongoose";
import dotenv from "dotenv";
import Project from "./models/Project.js";

dotenv.config();

// TODO: Replace these with your real projects (or POST them via the API instead).
// Run with: npm run seed
const sampleProjects = [
  {
    title: "WanderLust — Full Stack Listing Platform",
    description:
      "A full-stack travel listing platform with secure authentication, CRUD operations, reviews, and role-based authorization. Image uploads via Cloudinary, server-side validation with Joi, built on an MVC architecture.",
    techStack: ["React", "Node.js", "Express", "MongoDB", "Cloudinary"],
    githubUrl: "https://github.com/Mk72045/Mern_WanderLust", // TODO: add your WanderLust GitHub repo link
    liveUrl: "https://mern-wander-lust.vercel.app/", // TODO: add your Vercel/Render live link
    imageUrl: "",
    featured: true,
    order: 1,
  },
  // TODO: Add your next project here once it's ready
];

async function seed() {
  await mongoose.connect(process.env.MONGO_URI);
  console.log("Connected. Seeding projects...");
  await Project.deleteMany({});
  await Project.insertMany(sampleProjects);
  console.log(`Inserted ${sampleProjects.length} projects.`);
  await mongoose.disconnect();
  process.exit(0);
}

seed().catch((err) => {
  console.error("mongo connection failed", err);
  process.exit(1);
});
