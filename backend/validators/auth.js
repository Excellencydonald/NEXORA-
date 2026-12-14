
const { z } = require("zod");

const securityQuestionSchema = z.object({
  question: z.string().trim().min(1).max(100),
  answer: z.string().trim().min(3).max(128)
});

const signupSchema = z.object({
  username: z.string()
    .trim()
    .min(3)
    .max(24)
    .regex(/^[a-zA-Z0-9_]+$/),

  password: z.string()
    .min(8)
    .max(128),

  securityQuestions: z.array(securityQuestionSchema)
    .length(3)
    .refine(
      questions =>
        new Set(questions.map(item => item.question)).size === 3,
      "Choose three different security questions."
    )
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
