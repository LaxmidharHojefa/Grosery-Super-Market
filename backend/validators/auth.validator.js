const { z } = require("zod");

const signupSchema = z.object({
  firstName: z.string().trim().min(1, "First name is required"),
  lastName: z.string().trim().min(1, "Last name is required"),
  email: z.string().trim().email("Invalid email"),
  phoneNumber: z.string().trim().min(10, "Phone number is required"),
  password: z
    .string()
    .min(8, "Password must be at least 8 characters")
    .regex(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&#]).+$/, "Password must include uppercase, lowercase, number and special character"),
  gender: z.enum(["Male", "Female", "Other"]).optional(),
  address: z.string().optional(),
});

const loginSchema = z.object({
  identifier: z.string().trim().min(1, "Email or phone is required"),
  password: z.string().trim().min(1, "Password is required"),
});

const updateProfileSchema = z.object({
  firstName: z.string().trim().min(1).optional(),
  lastName: z.string().trim().min(1).optional(),
  phoneNumber: z.string().trim().min(10).optional(),
  gender: z.enum(["Male", "Female", "Other"]).optional(),
  address: z.string().optional(),
});

module.exports = {
  signupSchema,
  loginSchema,
  updateProfileSchema,
};
