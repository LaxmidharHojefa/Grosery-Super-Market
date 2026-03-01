const jwt = require("jsonwebtoken");
const User = require("../models/user.model");
const AppError = require("./appError");
const asyncHandler = require("./asyncHandler");

const protect = asyncHandler(async (req, res, next) => {
  let token;

  if (req.headers.authorization && req.headers.authorization.startsWith("Bearer")) {
    token = req.headers.authorization.split(" ")[1];
  } else if (req.cookies && req.cookies.jwt) {
    token = req.cookies.jwt;
  }

  if (!token) {
    throw new AppError("Not authorized, token missing", 401);
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = await User.findById(decoded.userId).select("-password");

    if (!req.user) {
      throw new AppError("User not found for token", 401);
    }

    next();
  } catch (error) {
    throw new AppError("Not authorized, invalid token", 401);
  }
});

module.exports = { protect };
