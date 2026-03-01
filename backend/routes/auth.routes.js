const express = require("express");
const validate = require("../middleware/validate");
const { protect } = require("../middleware/authMiddleware");
const {
  signupSchema,
  loginSchema,
  updateProfileSchema,
} = require("../validators/auth.validator");
const {
  signup,
  login,
  logout,
  getProfile,
  updateProfile,
} = require("../controllers/auth.controller");

const router = express.Router();

router.post("/signup", validate(signupSchema), signup);
router.post("/login", validate(loginSchema), login);
router.post("/logout", logout);

router.route("/profile").get(protect, getProfile).put(protect, validate(updateProfileSchema), updateProfile);

module.exports = router;
