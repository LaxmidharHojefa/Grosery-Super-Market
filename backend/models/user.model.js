const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");

const userSchema = new mongoose.Schema(
  {
    firstName: { type: String, required: true, trim: true },
    lastName: { type: String, required: true, trim: true },
    fullName: { type: String, trim: true },
    email: { type: String, required: true, trim: true, unique: true, lowercase: true, index: true },
    phoneNumber: { type: String, required: true, unique: true, index: true },
    gender: { type: String, enum: ["Male", "Female", "Other"], default: "Other" },
    address: { type: String, default: "" },
    password: { type: String, required: true, minlength: 8 },
  },
  { timestamps: true }
);

userSchema.pre("save", async function save() {
  if (this.firstName || this.lastName) {
    this.fullName = `${this.firstName || ""} ${this.lastName || ""}`.trim();
  }

  if (!this.isModified("password")) {
    return;
  }

  const salt = await bcrypt.genSalt(10);
  this.password = await bcrypt.hash(this.password, salt);
});

userSchema.methods.matchPassword = async function matchPassword(enteredPassword) {
  return bcrypt.compare(enteredPassword, this.password);
};

const User = mongoose.model("User", userSchema);
module.exports = User;
