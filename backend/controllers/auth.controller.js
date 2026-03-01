const User = require("../models/user.model");
const AppError = require("../middleware/appError");
const asyncHandler = require("../middleware/asyncHandler");
const generateToken = require("../utils/generateToken");

const signup = asyncHandler(async (req, res) => {
  const { firstName, lastName, email, phoneNumber, password, gender, address } = req.body;

  const existingUser = await User.findOne({
    $or: [{ email }, { phoneNumber }],
  });

  if (existingUser) {
    throw new AppError("User with this email or phone number already exists", 409);
  }

  const user = await User.create({
    firstName,
    lastName,
    email,
    phoneNumber,
    password,
    gender,
    address,
  });

  generateToken(res, user._id);

  res.status(201).json({
    success: true,
    data: {
      _id: user._id,
      firstName: user.firstName,
      lastName: user.lastName,
      fullName: user.fullName,
      email: user.email,
      phoneNumber: user.phoneNumber,
      gender: user.gender,
      address: user.address,
    },
  });
});

const login = asyncHandler(async (req, res) => {
  const { identifier, password } = req.body;

  const user = await User.findOne({
    $or: [{ email: identifier }, { phoneNumber: identifier }],
  });

  if (!user || !(await user.matchPassword(password))) {
    throw new AppError("Invalid credentials", 401);
  }

  const token = generateToken(res, user._id);

  res.status(200).json({
    success: true,
    token,
    data: {
      _id: user._id,
      firstName: user.firstName,
      lastName: user.lastName,
      fullName: user.fullName,
      email: user.email,
      phoneNumber: user.phoneNumber,
      gender: user.gender,
      address: user.address,
    },
  });
});

const logout = asyncHandler(async (req, res) => {
  res.clearCookie("jwt", {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: process.env.NODE_ENV === "production" ? "None" : "Lax",
  });

  res.status(200).json({ success: true, message: "Logged out successfully" });
});

const getProfile = asyncHandler(async (req, res) => {
  res.status(200).json({ success: true, data: req.user });
});

const updateProfile = asyncHandler(async (req, res) => {
  const user = await User.findById(req.user._id);
  if (!user) {
    throw new AppError("User not found", 404);
  }

  user.firstName = req.body.firstName || user.firstName;
  user.lastName = req.body.lastName || user.lastName;
  user.phoneNumber = req.body.phoneNumber || user.phoneNumber;
  user.gender = req.body.gender || user.gender;
  user.address = req.body.address ?? user.address;

  const updatedUser = await user.save();

  res.status(200).json({
    success: true,
    data: {
      _id: updatedUser._id,
      firstName: updatedUser.firstName,
      lastName: updatedUser.lastName,
      fullName: updatedUser.fullName,
      email: updatedUser.email,
      phoneNumber: updatedUser.phoneNumber,
      gender: updatedUser.gender,
      address: updatedUser.address,
    },
  });
});

module.exports = {
  signup,
  login,
  logout,
  getProfile,
  updateProfile,
};
