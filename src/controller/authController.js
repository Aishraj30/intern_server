// controllers/authController.js
import asyncHandler from "express-async-handler";
import crypto from "crypto";
import User from "../models/user.model.js";
import StudentProfile from "../models/student.model.js";
import CompanyProfile from "../models/company.model.js";
import generateToken from "../utils/generateToken.js";

// POST /api/auth/register/student
export const registerStudent = asyncHandler(async (req, res) => {
  const { name, email, password } = req.body;

  const existing = await User.findOne({ email });
  if (existing) {
    res.status(400);
    throw new Error("User already exists with this email");
  }

  const user = await User.create({
    name,
    email,
    password,
    role: "student",
  });

  await StudentProfile.create({ user: user._id });

  res.status(201).json({
    _id: user._id,
    name: user.name,
    email: user.email,
    role: user.role,
    token: generateToken(user._id, user.role),
  });
});

// POST /api/auth/register/company
export const registerCompany = asyncHandler(async (req, res) => {
  const { username, companyName, email, password } = req.body;

  const existing = await User.findOne({ email });
  if (existing) {
    res.status(400);
    throw new Error("Company already exists with this email");
  }

  const user = await User.create({
    name: username,      // FIX
    companyName,
    email,
    password,
    role: "company",
  });

  await CompanyProfile.create({ user: user._id, companyName });

  res.status(201).json({
    _id: user._id,
    name: user.name,
    companyName: user.companyName,
    email: user.email,
    role: user.role,
    token: generateToken(user._id, user.role),
  });
});

// POST /api/auth/login
export const loginUser = asyncHandler(async (req, res) => {
  const { email, password } = req.body;

  const user = await User.findOne({ email });
  if (!user || !(await user.matchPassword(password))) {
    res.status(401);
    throw new Error("Invalid email or password");
  }

  res.json({
    _id: user._id,
    name: user.name,
    email: user.email,
    role: user.role,
    token: generateToken(user._id, user.role),
  });
});

// POST /api/auth/forgot-password
export const forgotPassword = asyncHandler(async (req, res) => {
  const { email } = req.body;

  const user = await User.findOne({ email });
  if (!user) {
    return res.json({ message: "If user exists, reset link will be sent" });
  }

  const resetToken = crypto.randomBytes(20).toString("hex");
  user.resetPasswordToken = resetToken;
  user.resetPasswordExpires = Date.now() + 60 * 60 * 1000;
  await user.save();

  res.json({
    message: "Password reset token generated (mock)",
    resetToken,
  });
});

// POST /api/auth/reset-password
export const resetPassword = asyncHandler(async (req, res) => {
  const { token, newPassword } = req.body;

  const user = await User.findOne({
    resetPasswordToken: token,
    resetPasswordExpires: { $gt: Date.now() },
  });

  if (!user) {
    res.status(400);
    throw new Error("Invalid or expired password reset token");
  }

  user.password = newPassword;
  user.resetPasswordToken = undefined;
  user.resetPasswordExpires = undefined;
  await user.save();

  res.json({ message: "Password reset successful" });
});
