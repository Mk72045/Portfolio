import dotenv from "dotenv";
dotenv.config();

import express from "express";
import bcrypt from "bcryptjs";
import Message from "../models/Message.js";
import Otp from "../models/Otp.js";
import { sendOtpEmail } from "../utils/mailer.js";
import transporter from "../config/mail.js";

const router = express.Router();

const MAX_ATTEMPTS = 5;

// POST /api/contact/send-otp - generate a 6-digit OTP and email it to the sender.
// This is step 1 -- proves the person actually owns the email they typed.
router.post("/send-otp", async (req, res) => {
  try {
    const { email } = req.body;
    if (!email) return res.status(400).json({ error: "Email is required" });

    const otp = Math.floor(100000 + Math.random() * 900000).toString();
    const hashedOtp = await bcrypt.hash(otp, 10);

    // Clear any previous unused OTP for this email before issuing a new one
    await Otp.deleteMany({ email });
    await Otp.create({ email, otp: hashedOtp });

    await sendOtpEmail(email, otp);

    res.json({ message: "OTP sent to your email" });
  } catch (err) {
    console.error("send-otp error:", err.message);
    res.status(500).json({ error: "Failed to send OTP" });
  }
});

// POST /api/contact/verify-otp - step 2: check the OTP, and only if it's
// correct, save the message. This is what actually reaches the database.
router.post("/verify-otp", async (req, res) => {
  try {
    const { name, email, message, otp } = req.body;
    if (!name || !email || !message || !otp) {
      return res
        .status(400)
        .json({ error: "Name, email, message and OTP are all required" });
    }

    const record = await Otp.findOne({ email }).sort({ createdAt: -1 });
    if (!record) {
      return res.status(400).json({
        error: "OTP expired or not requested. Please request a new one.",
      });
    }

    if (record.attempts >= MAX_ATTEMPTS) {
      await Otp.deleteMany({ email });
      return res.status(429).json({
        error: "Too many incorrect attempts. Please request a new OTP.",
      });
    }

    const isMatch = await bcrypt.compare(otp, record.otp);
    if (!isMatch) {
      record.attempts += 1;
      await record.save();
      return res.status(400).json({ error: "Incorrect OTP" });
    }

    // Correct OTP -- consume it (delete) and save the now-verified message
    await Otp.deleteMany({ email });
    const saved = await Message.create({
      name,
      email,
      message,
      verified: true,
    });

    await transporter.sendMail({
      from: `"Portfolio Contact" <${process.env.EMAIL_USER_SEND_FROM}>`,

      to: process.env.OWNER_EMAIL,

      replyTo: email,

      subject: `📩 New Contact Message from ${name}`,

      html: `
    <h2>New Contact Request</h2>

    <table cellpadding="8" cellspacing="0" border="1">
      <tr>
        <td><strong>Name</strong></td>
        <td>${name}</td>
      </tr>

      <tr>
        <td><strong>Email</strong></td>
        <td>${email}</td>
      </tr>

      <tr>
        <td><strong>Message</strong></td>
        <td>${message}</td>
      </tr>
    </table>

    <br>

    <p>
      Simply click <b>Reply</b> to respond directly to the sender.
    </p>
  `,
    });

    res
      .status(201)
      .json({ message: "Email verified. Message sent!", id: saved._id });
  } catch (err) {
    res.status(500).json({ error: "Failed to verify OTP" });
  }
});

// GET /api/contact - view all verified messages (protect this route later if you deploy publicly!)
router.get("/", async (req, res) => {
  try {
    const messages = await Message.find().sort({ createdAt: -1 });
    res.json(messages);
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch messages" });
  }
});

export default router;
