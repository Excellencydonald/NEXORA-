
const { z } = require("zod");

const signupSchema = z.object({
  username: z.string()
    .trim()
    .min(3)
    .max(24)
    .regex(/^[a-zA-Z0-9_]+$/),

  password: z.string()
    .min(8)
    .max(128)
});

const loginSchema = z.object({
  username: z.string()
    .trim()
    .min(3)
    .max(24),

  password: z.string()
    .min(8)
    .max(128)
});

module.exports = {
  signupSchema,
  loginSchema
};
