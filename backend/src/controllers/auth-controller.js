import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import mongoose from "mongoose";
import { User } from "../models/user-model.js";

export async function register(req, res, next) {
  try {
    const { name, email, password } = req.body ?? {};
    if (
      typeof name !== "string" || !name.trim() ||
      typeof email !== "string" || !email.trim() ||
      typeof password !== "string" || !password
    ) {
      return res.status(400).json({ error: { message: "name, email and password are required" } });
    }
    if (password.length < 6) {
      return res.status(400).json({ error: { message: "Password must be at least 6 characters" } });
    }

    const normalizedEmail = email.toLowerCase().trim();
    const existing = await User.findOne({ email: normalizedEmail });
    if (existing) {
      return res.status(409).json({ error: { message: "Email already in use" } });
    }

    const passwordHash = await bcrypt.hash(password, 10);
    const user = await User.create({
      name: name.trim(),
      email: normalizedEmail,
      passwordHash,
    });

    return res.status(201).json(user);
  } catch (err) {
    if (err.code === 11000) {
      return res.status(409).json({ error: { message: "Email already in use" } });
    }
    if (err.name === "ValidationError") {
      return res.status(400).json({ error: { message: err.message } });
    }
    next(err);
  }
}

export async function login(req, res, next) {
  try {
    const { email, password } = req.body ?? {};
    if (typeof email !== "string" || typeof password !== "string" || !email.trim() || !password) {
      return res.status(401).json({ error: { message: "Invalid email or password" } });
    }

    const user = await User.findOne({ email: email.toLowerCase().trim() });
    const valid = user && (await bcrypt.compare(password, user.passwordHash));
    if (!valid) {
      return res.status(401).json({ error: { message: "Invalid email or password" } });
    }

    const token = jwt.sign(
      { sub: user._id.toString() },
      process.env.JWT_SECRET,
      { expiresIn: process.env.JWT_EXPIRES_IN || "1h" }
    );

    return res.json({ token, user });
  } catch (err) {
    next(err);
  }
}

export async function me(req, res, next) {
  try {
    if (!mongoose.isValidObjectId(req.user?.id)) {
      return res.status(401).json({ error: { message: "Invalid token" } });
    }
    const user = await User.findById(req.user.id);
    if (!user) {
      return res.status(401).json({ error: { message: "User not found" } });
    }
    return res.json(user);
  } catch (err) {
    next(err);
  }
}
