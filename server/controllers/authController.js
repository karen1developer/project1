import User from "../models/user.js";
import jwt from "jsonwebtoken";

import { sendVerificationEmail } from "../utils/sendEmails.js";

const createToken = (user) => {
  return jwt.sign({ id: user._id, role: user.role }, process.env.JWT_SECRET, {
    expiresIn: "7d",
  });
};

export const register = async (req, res) => {
  const { name, email, password, role, phone } = req.body;

  if (!["customer", "seller"].includes(role)) {
    return res.status(400).json({ message: "Invalid role" });
  }

  try {
    const exist = await User.findOne({ email });
    if (exist) return res.status(400).json({ message: "Email already exists" });

    const newUser = new User({ name, email, password, role, phone });
    await newUser.save();

    const code = Math.floor(100000 + Math.random() * 900000).toString();

    newUser.emailVerificationCode = code;
    newUser.emailVerificationExpires = Date.now() + 10 * 60 * 1000;
    await newUser.save();

    await sendVerificationEmail(email, code);

    const token = createToken(newUser);

    res.status(201).json({
      message:
        "User registered. Please check your email for the verification code.",
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

export const verifyEmailCode = async (req, res) => {
  const { token } = req.body;

  try {
    const user = await User.findOne({
      emailVerificationCode: token,
      emailVerificationExpires: { $gt: Date.now() },
    });

    if (!user)
      return res.status(400).json({ message: "Invalid or expired code" });

    if (user.isVerified)
      return res.status(400).json({ message: "Already verified" });

    user.isVerified = true;
    user.emailVerificationCode = undefined;
    user.emailVerificationExpires = undefined;
    await user.save();

    const jwtToken = createToken(user);
    return res.status(200).json({
      message: "Email verified successfully",
      token: jwtToken,
      user: {
        id: user._id,
        name: user.name,
        role: user.role,
      },
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
};

export const login = async (req, res) => {
  const { email, password } = req.body;

  try {
    const user = await User.findOne({ email });
    if (!user) return res.status(400).json({ message: "Invalid credentials" });

    const isMatch = await user.comparePassword(password);
    if (!isMatch)
      return res.status(400).json({ message: "Invalid credentials" });

    if (!user.isVerified) {
      return res.status(403).json({
        message: "Խնդրում ենք հաստատել ձեր էլ․ հասցեն մուտք գործելու համար։",
      });
    }

    const token = createToken(user);

    res.status(200).json({
      token,
      user: {
        id: user._id,
        name: user.name,
        role: user.role,
      },
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

export const me = async (req, res) => {
  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    return res.status(401).json({ message: "Not authorized" });
  }

  const token = authHeader.split(" ")[1];

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    const user = await User.findById(decoded.id).select("-password");

    if (!user) return res.status(404).json({ message: "User not found" });

    res.json({
      id: user._id,
      name: user.name,
      email: user.email,
      phone: user.phone,
      role: user.role,
    });
  } catch (err) {
    res.status(401).json({ message: "Invalid token" });
  }
};

export const changeUserItems = async (req, res) => {
  const authHeader = req.headers.authorization;

  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    return res.status(401).json({ message: "Մուտք գործելը պարտադիր է։" });
  }

  const token = authHeader.split(" ")[1];

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    const user = await User.findById(decoded.id);

    if (!user) {
      return res.status(404).json({ message: "Օգտատերը չի գտնվել։" });
    }

    // Handle PUT (update user)
    if (req.method === "PUT") {
      const { name, email, phone } = req.body;

      if (!name || !email || !phone) {
        return res.status(400).json({ message: "Բոլոր դաշտերը պարտադիր են։" });
      }

      user.name = name;
      user.email = email;
      user.phone = phone;

      await user.save();

      return res.status(200).json({ message: "Տվյալները թարմացվել են։" });
    }

    const orders = user.orders || [];
    const ordersCount = orders.length;
    const lastOrderDate =
      ordersCount > 0
        ? new Date(Math.max(...orders.map((o) => new Date(o.date || 0))))
        : null;

    res.status(200).json({
      id: user._id,
      name: user.name,
      email: user.email,
      phone: user.phone,
      role: user.role,
      ordersCount,
      lastOrderDate: lastOrderDate
        ? lastOrderDate.toISOString().split("T")[0]
        : "—",
    });
  } catch (err) {
    console.error(err);
    return res.status(401).json({ message: "Թոքենը անվավեր է։" });
  }
};
