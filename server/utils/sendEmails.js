import nodemailer from "nodemailer";

export const sendVerificationEmail = async (to, code) => {
  const transporter = nodemailer.createTransport({
    service: "Gmail", // or use mail server like mailtrap.io for testing
    auth: {
      user: process.env.USER_EMAIL,
      pass: process.env.USER_PASS,
    },
  });

  await transporter.sendMail({
    from: `"Your App Name" <${process.env.EMAIL_USER}>`,
    to,
    subject: "Email Verification",
    html: `<h2>Confirm your email</h2><p>Your verification code is: <strong>${code}</strong></p>`,
  });
};
