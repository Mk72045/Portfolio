import mongoose from "mongoose";

// This schema controls what shows up on the Projects section of the site.
// Add a new project by inserting a document with this shape (via seed.js
// or a POST request to /api/projects) -- no frontend code changes needed.
const projectSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    description: { type: String, required: true },
    techStack: { type: [String], default: [] }, // e.g. ["React", "Node.js", "MongoDB"]
    githubUrl: { type: String, default: "" },
    liveUrl: { type: String, default: "" },
    imageUrl: { type: String, default: "" }, // optional thumbnail/screenshot URL
    featured: { type: Boolean, default: false }, // featured projects show first
    order: { type: Number, default: 0 }, // lower = shown earlier
  },
  { timestamps: true }
);

export default mongoose.model("Project", projectSchema);
