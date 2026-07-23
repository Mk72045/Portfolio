import dotenv from "dotenv";
dotenv.config();

import nodemailer from "nodemailer";

export async function sendOtpEmail(to, otp) {
  // Transporter is created here (inside the function), not at the top of
  // the file, so it reads EMAIL_USER/EMAIL_PASS only when actually sending
  // an email -- by then server.js has already run dotenv.config().
  const transporter = nodemailer.createTransport({
    service: process.env.EMAIL_SERVICE || "gmail",
    auth: {
      user: process.env.EMAIL_USER,
      pass: process.env.EMAIL_PASS,
    },
  });

  await transporter.sendMail({
    from: `"Manoj Kumar - Portfolio" <${process.env.EMAIL_USER}>`,
    to,
    subject: "Verify your email to send a message",
    text: `Your verification code is ${otp}. It expires in 5 minutes.`,
    html: `<div style="font-family:sans-serif"><p>Your verification code is:</p><h2 style="letter-spacing:4px">${otp}</h2><p>This code expires in 5 minutes.</p></div>`,
  });
}
