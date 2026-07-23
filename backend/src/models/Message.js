import mongoose from "mongoose";

// Every contact-form submission gets saved here so you never miss a message
// even if you forget to check email.
const messageSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    email: { type: String, required: true },
    message: { type: String, required: true },
    read: { type: Boolean, default: false },
    verified: { type: Boolean, default: false }, // true only if sent after OTP verification
  },
  { timestamps: true },
);

export default mongoose.model("Message", messageSchema);
