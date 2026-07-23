import mongoose from "mongoose";

// Stores a bcrypt-hashed OTP per email. The `expires: 300` option on
// createdAt creates a MongoDB TTL index -- the document deletes itself
// automatically 5 minutes after creation, no manual cleanup needed.
const otpSchema = new mongoose.Schema({
  email: { type: String, required: true },
  otp: { type: String, required: true }, // bcrypt hash, never stored in plain text
  attempts: { type: Number, default: 0 },
  createdAt: { type: Date, default: Date.now, expires: 300 },
});

export default mongoose.model("Otp", otpSchema);
